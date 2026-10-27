import { describe, it, expect, vi } from 'vitest';
import { generateContent } from '../src/generator/generator';
import { LlmClient } from '../src/llm/client';
import { SupabaseClient } from '@supabase/supabase-js';
import fs from 'node:fs';
import path from 'node:path';

describe('F3.2 - Generator (pipeline gen)', () => {
  const mockScenario = {
    id: '11111111-1111-1111-1111-111111111111',
    slug: 'her2-temprano',
    name: 'HER2+ temprano: neoadyuvancia y adyuvancia',
    subtype: 'HER2+',
    stage: 'I-III'
  };

  const mockSources = [
    {
      id: '22222222-2222-2222-2222-222222222222',
      name: 'NCCN Guidelines Breast Cancer',
      version: 'v1.2026',
      authorized: true,
      notes: 'Guía oficial'
    }
  ];

  // Cargar fixture 100% válido para pregunta_control
  const validFixturePath = path.resolve(__dirname, '../fixtures/pregunta_control.valid.json');
  const validQuestionData = JSON.parse(fs.readFileSync(validFixturePath, 'utf8'));

  function createMockSupabase(hasAuthorizedSources = true): SupabaseClient {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const client: any = {
      from: vi.fn((table: string) => {
        if (table === 'scenarios') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            maybeSingle: vi.fn().mockResolvedValue({ data: mockScenario, error: null })
          };
        }
        if (table === 'content_sources') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockResolvedValue({
              data: hasAuthorizedSources ? mockSources : [],
              error: null
            })
          };
        }
        if (table === 'trials') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            limit: vi.fn().mockResolvedValue({ data: [], error: null })
          };
        }
        return {
          select: vi.fn().mockReturnThis(),
          insert: vi.fn().mockReturnThis(),
          update: vi.fn().mockReturnThis(),
          eq: vi.fn().mockReturnThis(),
          limit: vi.fn().mockReturnThis(),
          maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
          single: vi.fn().mockResolvedValue({ data: { id: 'mock-id' }, error: null })
        };
      })
    };
    return client as unknown as SupabaseClient;
  }

  it('se niega rotundamente a generar si el escenario no tiene fuentes autorizadas', async () => {
    const mockSupabase = createMockSupabase(false); // authorized = false
    const mockLlm = new LlmClient({ config: { llmApiKey: 'test' } });

    await expect(
      generateContent({
        type: 'pregunta_control',
        scenarioSlug: 'her2-temprano',
        count: 1,
        tier: 1,
        client: mockSupabase,
        llmClient: mockLlm
      })
    ).rejects.toThrow(/no cuenta con fuentes autorizadas/);
  });

  it('genera un elemento válido al primer intento', async () => {
    const mockSupabase = createMockSupabase(true);
    const mockLlm = new LlmClient({ config: { llmApiKey: 'test' } });

    vi.spyOn(mockLlm, 'completeJson').mockResolvedValue({
      data: validQuestionData,
      result: {
        content: JSON.stringify(validQuestionData),
        reportedModel: 'gemini-3.5-flash',
        usage: { promptTokens: 100, completionTokens: 50, totalTokens: 150 },
        latencyMs: 120,
        costUsd: 0
      }
    });

    const report = await generateContent({
      type: 'pregunta_control',
      scenarioSlug: 'her2-temprano',
      count: 1,
      tier: 1,
      dryRun: true,
      client: mockSupabase,
      llmClient: mockLlm
    });

    expect(report.createdCount).toBe(1);
    expect(report.rejectedCount).toBe(0);
    expect(report.items[0].valid).toBe(true);
    expect(report.items[0].attempts).toBe(1);
  });

  it('se recupera cuando el primer intento es inválido y el reintento devuelve JSON válido', async () => {
    const mockSupabase = createMockSupabase(true);
    const mockLlm = new LlmClient({ config: { llmApiKey: 'test' } });

    // Intento 1: inválido (le falta stem y opciones)
    const invalidData = { title: 'Pregunta rota', options: [] };

    let callCount = 0;
    vi.spyOn(mockLlm, 'completeJson').mockImplementation(async () => {
      callCount++;
      if (callCount === 1) {
        return {
          data: invalidData,
          result: {
            content: JSON.stringify(invalidData),
            reportedModel: 'gemini-3.5-flash',
            usage: { promptTokens: 50, completionTokens: 10, totalTokens: 60 },
            latencyMs: 100,
            costUsd: 0
          }
        };
      }
      // Intento 2: corregido y válido
      return {
        data: validQuestionData,
        result: {
          content: JSON.stringify(validQuestionData),
          reportedModel: 'gemini-3.5-flash',
          usage: { promptTokens: 120, completionTokens: 50, totalTokens: 170 },
          latencyMs: 110,
          costUsd: 0
        }
      };
    });

    const report = await generateContent({
      type: 'pregunta_control',
      scenarioSlug: 'her2-temprano',
      count: 1,
      tier: 1,
      dryRun: true,
      client: mockSupabase,
      llmClient: mockLlm
    });

    expect(report.createdCount).toBe(1);
    expect(report.rejectedCount).toBe(0);
    expect(report.items[0].attempts).toBe(2);
    expect(callCount).toBe(2);
  });

  it('descarta el elemento si falla la validación en los 3 intentos (1 inicial + 2 reintentos)', async () => {
    const mockSupabase = createMockSupabase(true);
    const mockLlm = new LlmClient({ config: { llmApiKey: 'test' } });

    const persistentInvalidData = {
      title: 'Invalida persistente',
      stem: 'Stem sin contexto ni opciones',
      options: []
    };

    let callCount = 0;
    vi.spyOn(mockLlm, 'completeJson').mockImplementation(async () => {
      callCount++;
      return {
        data: persistentInvalidData,
        result: {
          content: JSON.stringify(persistentInvalidData),
          reportedModel: 'gemini-3.5-flash',
          usage: { promptTokens: 50, completionTokens: 10, totalTokens: 60 },
          latencyMs: 90,
          costUsd: 0
        }
      };
    });

    const report = await generateContent({
      type: 'pregunta_control',
      scenarioSlug: 'her2-temprano',
      count: 1,
      tier: 1,
      dryRun: true,
      client: mockSupabase,
      llmClient: mockLlm
    });

    expect(report.createdCount).toBe(0);
    expect(report.rejectedCount).toBe(1);
    expect(report.items[0].valid).toBe(false);
    expect(report.items[0].attempts).toBe(3); // 1 intento inicial + 2 reintentos = 3 llamadas
    expect(callCount).toBe(3);
  });
});
