import { describe, it, expect, vi } from 'vitest';
import { LlmClient, QuotaExceededError } from '../src/llm/client';

describe('F3.2 - LlmClient (Cliente OpenAI-Compatible)', () => {
  it('realiza una petición exitosa y parsea JSON correctamente', async () => {
    const mockResponse = {
      choices: [
        {
          index: 0,
          message: {
            role: 'assistant',
            content: JSON.stringify({ status: 'ok', score: 100 })
          }
        }
      ],
      model: 'gemini-3.5-flash',
      usage: { prompt_tokens: 10, completion_tokens: 8, total_tokens: 18 }
    };

    const mockFetch = vi.fn().mockResolvedValue({
      ok: true,
      status: 200,
      json: async () => mockResponse
    });

    const client = new LlmClient({
      config: { llmApiKey: 'test-key', llmBaseUrl: 'https://test-api.com/v1/' },
      fetchFn: mockFetch as unknown as typeof fetch
    });

    const { data, result } = await client.completeJson<{ status: string; score: number }>([
      { role: 'user', content: 'Dame el JSON' }
    ]);

    expect(data.status).toBe('ok');
    expect(data.score).toBe(100);
    expect(result.reportedModel).toBe('gemini-3.5-flash');
    expect(result.usage.totalTokens).toBe(18);
    expect(result.costUsd).toBe(0);
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  it('reintenta ante error 429 transitorio y tiene éxito en el siguiente intento', async () => {
    let callCount = 0;
    const mockFetch = vi.fn().mockImplementation(async () => {
      callCount++;
      if (callCount === 1) {
        return {
          ok: false,
          status: 429,
          json: async () => ({ error: { message: 'Too many requests, slow down' } })
        };
      }
      return {
        ok: true,
        status: 200,
        json: async () => ({
          choices: [{ message: { content: '{"success": true}' } }],
          model: 'gemini-3.5-flash',
          usage: { total_tokens: 15 }
        })
      };
    });

    const client = new LlmClient({
      config: { llmApiKey: 'test-key' },
      fetchFn: mockFetch as unknown as typeof fetch,
      initialBackoffMs: 10,
      maxRetries: 2
    });

    const { data } = await client.completeJson<{ success: boolean }>([
      { role: 'user', content: 'test' }
    ]);

    expect(data.success).toBe(true);
    expect(callCount).toBe(2);
  });

  it('detiene inmediatamente ante cuota diaria agotada (429 Quota Exceeded) lanzando QuotaExceededError', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 429,
      json: async () => ({
        error: { message: 'Resource has been exhausted (e.g. check quota, daily limit reached)' }
      })
    });

    const client = new LlmClient({
      config: { llmApiKey: 'test-key' },
      fetchFn: mockFetch as unknown as typeof fetch,
      maxRetries: 3
    });

    await expect(
      client.complete([{ role: 'user', content: 'test' }])
    ).rejects.toThrow(QuotaExceededError);

    // No debe reintentar si la cuota diaria está agotada
    expect(mockFetch).toHaveBeenCalledTimes(1);
  });

  it('falla limpiamente si el error 503 persiste tras agotar los reintentos', async () => {
    const mockFetch = vi.fn().mockResolvedValue({
      ok: false,
      status: 503,
      text: async () => 'Service Temporarily Unavailable'
    });

    const client = new LlmClient({
      config: { llmApiKey: 'test-key' },
      fetchFn: mockFetch as unknown as typeof fetch,
      initialBackoffMs: 5,
      maxRetries: 2
    });

    await expect(
      client.complete([{ role: 'user', content: 'test' }])
    ).rejects.toThrow(/Error 503 tras 2 reintentos/);

    expect(mockFetch).toHaveBeenCalledTimes(3); // 1 inicial + 2 reintentos
  });

  it('bloquea el envío si se detectan identificadores de pacientes reales', () => {
    expect(() => {
      LlmClient.assertNoPatientData('Paciente con historia clínica: 123456');
    }).toThrow(/Bloqueo de seguridad/);

    expect(() => {
      LlmClient.assertNoPatientData('C.I. 18234567 femenina de 54 años');
    }).toThrow(/Bloqueo de seguridad/);

    // Texto clínico docente general debe permitirse
    expect(() => {
      LlmClient.assertNoPatientData('Mujer de 54 años con carcinoma ductal infiltrante cT2N1M0');
    }).not.toThrow();
  });
});
