import { PipelineConfig, loadPipelineConfig } from '../config/env';

export class QuotaExceededError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'QuotaExceededError';
  }
}

export interface LlmUsage {
  promptTokens: number;
  completionTokens: number;
  totalTokens: number;
}

export interface LlmCompletionResult {
  content: string;
  reportedModel: string;
  usage: LlmUsage;
  latencyMs: number;
  costUsd: number;
}

export interface LlmMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface LlmCompletionOptions {
  model?: string;
  temperature?: number;
  maxTokens?: number;
  responseFormatJson?: boolean;
}

export interface LlmClientOptions {
  config?: Partial<PipelineConfig>;
  fetchFn?: typeof fetch;
  maxRetries?: number;
  initialBackoffMs?: number;
}

export class LlmClient {
  private config: PipelineConfig;
  private fetchFn: typeof fetch;
  private maxRetries: number;
  private initialBackoffMs: number;

  constructor(options: LlmClientOptions = {}) {
    this.config = loadPipelineConfig(options.config);
    this.fetchFn = options.fetchFn || fetch;
    this.maxRetries = options.maxRetries ?? 3;
    this.initialBackoffMs = options.initialBackoffMs ?? 1000;
  }

  /**
   * Sanitización: rechaza cualquier entrada que sugiera datos identificables de pacientes reales
   */
  public static assertNoPatientData(text: string): void {
    const sensitivePatterns = [
      /\b(?:historia clínica|nro de historia|nro\. historia|c\.i\.|cédula|cedula|ssn|dni)\s*[:#]?\s*\d+/i,
      /\b(?:nombre del paciente|paciente real|dirección del paciente)\s*[:#]/i
    ];

    for (const pattern of sensitivePatterns) {
      if (pattern.test(text)) {
        throw new Error('Bloqueo de seguridad: Se detectaron posibles identificadores de pacientes en el contenido.');
      }
    }
  }

  /**
   * Ejecuta una petición de chat completion contra el endpoint OpenAI-compatible con reintentos exponenciales
   */
  public async complete(
    messages: LlmMessage[],
    options: LlmCompletionOptions = {}
  ): Promise<LlmCompletionResult> {
    if (!this.config.llmApiKey) {
      throw new Error('Falta LLM_API_KEY en pipeline/.env.local');
    }

    // Verificar que los mensajes no incluyan datos de pacientes
    for (const msg of messages) {
      LlmClient.assertNoPatientData(msg.content);
    }

    const model = options.model || this.config.llmModel;
    const maxTokens = options.maxTokens || this.config.llmMaxTokens;
    const temperature = options.temperature ?? 0.2;

    const url = this.config.llmBaseUrl.replace(/\/$/, '') + '/chat/completions';
    const body: Record<string, unknown> = {
      model,
      messages,
      max_tokens: maxTokens,
      temperature
    };

    if (options.responseFormatJson) {
      body.response_format = { type: 'json_object' };
    }

    let attempt = 0;
    let backoff = this.initialBackoffMs;

    while (attempt <= this.maxRetries) {
      const startTime = Date.now();
      try {
        const response = await this.fetchFn(url, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${this.config.llmApiKey}`
          },
          body: JSON.stringify(body)
        });

        const latencyMs = Date.now() - startTime;

        if (response.ok) {
          const data = (await response.json()) as {
            choices?: Array<{ message?: { content?: string } }>;
            model?: string;
            usage?: { prompt_tokens?: number; completion_tokens?: number; total_tokens?: number };
          };
          const choice = data.choices?.[0];
          const content = choice?.message?.content || '';
          const reportedModel = data.model || model;

          const usage: LlmUsage = {
            promptTokens: data.usage?.prompt_tokens ?? 0,
            completionTokens: data.usage?.completion_tokens ?? 0,
            totalTokens: data.usage?.total_tokens ?? 0
          };

          return {
            content,
            reportedModel,
            usage,
            latencyMs,
            costUsd: 0.0 // Nivel gratuito
          };
        }

        const errorStatus = response.status;
        let errorBodyText = '';
        try {
          const errJson = await response.json();
          errorBodyText = JSON.stringify(errJson);
        } catch {
          errorBodyText = await response.text();
        }

        // Caso 429: Rate limit o cuota agotada
        if (errorStatus === 429) {
          const lower = errorBodyText.toLowerCase();
          const isDailyQuotaExhausted =
            lower.includes('quota') ||
            lower.includes('resource_exhausted') ||
            lower.includes('exhausted') ||
            lower.includes('per_day') ||
            lower.includes('daily');

          if (isDailyQuotaExhausted) {
            throw new QuotaExceededError(
              `Cuota diaria de LLM agotada (429): ${errorBodyText}`
            );
          }

          if (attempt === this.maxRetries) {
            throw new Error(`Error 429 tras ${attempt} reintentos: ${errorBodyText}`);
          }
        } else if (errorStatus === 503) {
          if (attempt === this.maxRetries) {
            throw new Error(`Error 503 tras ${attempt} reintentos: ${errorBodyText}`);
          }
        } else {
          // Otros errores HTTP (400, 401, 403, 404, 500) no son transitorios
          throw new Error(`Error LLM (${errorStatus}): ${errorBodyText}`);
        }
      } catch (err: unknown) {
        if (err instanceof QuotaExceededError) {
          throw err;
        }

        if (attempt >= this.maxRetries) {
          throw err;
        }
      }

      attempt++;
      await new Promise((resolve) => setTimeout(resolve, backoff));
      backoff *= 2;
    }

    throw new Error(`Fallo tras ${this.maxRetries} reintentos.`);
  }

  /**
   * Genera y parsea una salida estructurada en JSON
   */
  public async completeJson<T>(
    messages: LlmMessage[],
    options: LlmCompletionOptions = {}
  ): Promise<{ data: T; result: LlmCompletionResult }> {
    const result = await this.complete(messages, {
      ...options,
      responseFormatJson: true
    });

    let raw = result.content.trim();
    // Extraer bloque json si viene envuelto en markdown ```json ... ```
    if (raw.startsWith('```')) {
      const match = raw.match(/```(?:json)?\s*([\s\S]*?)\s*```/);
      if (match) {
        raw = match[1];
      }
    }

    try {
      const parsed = JSON.parse(raw) as T;
      return { data: parsed, result };
    } catch (parseErr: unknown) {
      const msg = parseErr instanceof Error ? parseErr.message : String(parseErr);
      throw new Error(`Error parseando JSON devuelto por el modelo: ${msg}\nTexto recibido:\n${raw}`);
    }
  }
}
