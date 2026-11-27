import { describe, it, expect, vi, beforeAll, afterAll } from 'vitest';
import path from 'node:path';
import fs from 'node:fs';
import os from 'node:os';
import { SupabaseClient } from '@supabase/supabase-js';
import { importFromPath, computeContentHash, normalizeDoi } from '../src/importer/importer';

describe('F3.2 / fix/importer-ensayos-vinculos - Importer (pipeline import)', () => {
  const fixturesDir = path.resolve(__dirname, '../fixtures');
  let tempDir: string;

  beforeAll(() => {
    tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'onco-importer-test-'));
  });

  afterAll(() => {
    if (tempDir && fs.existsSync(tempDir)) {
      fs.rmSync(tempDir, { recursive: true, force: true });
    }
  });

  it('calcula un hash de contenido determinista e independiente del orden de claves', () => {
    const objA = { title: 'Trastuzumab', tier: 1, dose: '6 mg/kg' };
    const objB = { dose: '6 mg/kg', title: 'Trastuzumab', tier: 1 };

    const hashA = computeContentHash(objA);
    const hashB = computeContentHash(objB);

    expect(hashA).toBe(hashB);
    expect(hashA).toHaveLength(64); // SHA-256 hex
  });

  it('valida exitosamente todos los fixtures válidos en modo --dry-run', async () => {
    const validFixtures = [
      'caso_clinico.valid.json',
      'pregunta_control.valid.json',
      'flashcard.valid.json',
      'ensayo.valid.json',
      'farmaco.valid.json',
      'esquema.valid.json',
      'nodo_algoritmo.valid.json',
      'arista_algoritmo.valid.json',
      'capitulo_ruta.valid.json',
      'escenario.valid.json',
      'familia.valid.json',
      'toxicidad.valid.json'
    ];

    for (const fixtureName of validFixtures) {
      const fixturePath = path.join(fixturesDir, fixtureName);
      const report = await importFromPath(fixturePath, { dryRun: true });

      expect(report.dryRun).toBe(true);
      expect(report.totalItems).toBe(1);
      expect(report.validCount).toBe(1);
      if (report.invalidCount > 0) {
      console.log('Report errors:', JSON.stringify(report.errors, null, 2));
    }
    expect(report.invalidCount).toBe(0);
      expect(report.errors).toHaveLength(0);
    }
  });

  it('detecta y reporta errores en los fixtures inválidos en modo --dry-run', async () => {
    const invalidFixtures = [
      'caso_clinico.invalid.json',
      'pregunta_control.invalid.json',
      'flashcard.invalid.json',
      'ensayo.invalid.json'
    ];

    for (const fixtureName of invalidFixtures) {
      const fixturePath = path.join(fixturesDir, fixtureName);
      const report = await importFromPath(fixturePath, { dryRun: true });

      expect(report.totalItems).toBe(1);
      expect(report.validCount).toBe(0);
      expect(report.invalidCount).toBe(1);
      expect(report.errors.length).toBeGreaterThan(0);
      expect(report.errors[0].errors.length).toBeGreaterThan(0);
    }
  });

  it('maneja un archivo que contiene un array con múltiples elementos', async () => {
    const fixturePath = path.join(fixturesDir, 'flashcard.valid.json');
    const report = await importFromPath(fixturePath, { dryRun: true });
    expect(report.totalFiles).toBe(1);
    expect(report.validCount).toBe(1);
  });

  // ---------------------------------------------------------------------------
  // Pruebas unitarias de F3.5 corrección del importador y vinculación de ensayos
  // ---------------------------------------------------------------------------

  function createMockImporterSupabase() {
    const insertedTrials: Array<Record<string, unknown>> = [];
    const insertedArms: Array<Record<string, unknown>> = [];
    const insertedQuestions: Array<Record<string, unknown>> = [];
    const insertedOptions: Array<Record<string, unknown>> = [];
    const insertedQuestionTrials: Array<{ question_id: string; trial_id: string }> = [];
    const insertedQuestionDrugs: Array<{ question_id: string; drug_id: string }> = [];
    const insertedContentVersions: Array<Record<string, unknown>> = [];
    const insertedReviewEvents: Array<Record<string, unknown>> = [];
    const insertedNodes: Array<Record<string, unknown>> = [];
    const insertedEdges: Array<Record<string, unknown>> = [];
    const insertedChapterNodes: Array<Record<string, unknown>> = [];
    const insertedNodeTrials: Array<Record<string, unknown>> = [];

    let qCounter = 0;
    let tCounter = 0;

    const mockClient = {
      from: vi.fn((table: string) => {
        if (table === 'scenarios') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn((_col: string, val: string) => ({
              maybeSingle: vi.fn().mockImplementation(() => {
                if (val === 'her2-temprano') {
                  return Promise.resolve({ data: { id: 'sc-her2-uuid', slug: 'her2-temprano' }, error: null });
                }
                return Promise.resolve({ data: null, error: null });
              })
            }))
          };
        }

        if (table === 'route_chapters') {
          return {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn().mockReturnThis(),
            order: vi.fn().mockReturnThis(),
            limit: vi.fn().mockReturnThis(),
            maybeSingle: vi.fn().mockResolvedValue({ data: { id: 'chapter-1-uuid' }, error: null }),
            insert: vi.fn().mockReturnValue({
              select: vi.fn().mockReturnValue({
                single: vi.fn().mockResolvedValue({ data: { id: 'chapter-1-uuid' }, error: null })
              })
            }),
            update: vi.fn().mockReturnValue({
              eq: vi.fn().mockResolvedValue({ data: null, error: null })
            })
          };
        }

        if (table === 'drugs') {
          return {
            select: vi.fn().mockResolvedValue({
              data: [
                { id: 'drug-tras-uuid', generic_name: 'Trastuzumab', abbreviation: 'T-DM1', brand_names: ['Herceptin'] },
                { id: 'drug-pert-uuid', generic_name: 'Pertuzumab', abbreviation: null, brand_names: ['Perjeta'] }
              ],
              error: null
            })
          };
        }

        if (table === 'generation_jobs') {
          return {
            insert: vi.fn().mockReturnValue({
              select: vi.fn().mockReturnValue({
                single: vi.fn().mockResolvedValue({ data: { id: 'job-test-uuid' }, error: null })
              })
            }),
            update: vi.fn().mockReturnValue({
              eq: vi.fn().mockResolvedValue({ data: null, error: null })
            })
          };
        }

        if (table === 'trials') {
          const filters: Record<string, unknown> = {};
          const queryObj = {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn((col: string, val: unknown) => {
              filters[col] = val;
              return queryObj;
            }),
            ilike: vi.fn((col: string, val: string) => {
              filters[col] = val;
              return queryObj;
            }),
            maybeSingle: vi.fn().mockImplementation(() => {
              const found = insertedTrials.find((t) => {
                if (filters.source_key) return t.source_key === filters.source_key;
                if (filters.doi) return String(t.doi).toLowerCase() === String(filters.doi).toLowerCase();
                return false;
              });
              return Promise.resolve({ data: found ? { ...found } : null, error: null });
            }),
            insert: vi.fn((trialData: Record<string, unknown>) => {
              tCounter++;
              const record = { id: `trial-${tCounter}-uuid`, version: 1, status: 'draft_ai', ...trialData };
              insertedTrials.push(record);
              return {
                select: vi.fn().mockReturnValue({
                  single: vi.fn().mockResolvedValue({ data: record, error: null })
                })
              };
            }),
            update: vi.fn((patch: Record<string, unknown>) => ({
              eq: vi.fn((col: string, val: unknown) => {
                const item = insertedTrials.find((t) => t[col] === val);
                if (item) Object.assign(item, patch);
                return Promise.resolve({ data: item, error: null });
              })
            }))
          };
          return queryObj;
        }

        if (table === 'trial_arms') {
          return {
            insert: vi.fn((armsData: Array<Record<string, unknown>>) => {
              insertedArms.push(...armsData);
              return Promise.resolve({ data: armsData, error: null });
            })
          };
        }

        if (table === 'questions') {
          const filters: Record<string, unknown> = {};
          const queryObj = {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn((col: string, val: unknown) => {
              filters[col] = val;
              return queryObj;
            }),
            neq: vi.fn((_col: string, _val: unknown) => queryObj),
            is: vi.fn((_col: string, _val: unknown) => queryObj),
            maybeSingle: vi.fn().mockImplementation(() => {
              if (!filters.source_key) {
                return Promise.resolve({ data: null, error: null });
              }
              const found = insertedQuestions.find((q) => {
                if (q.source_key !== filters.source_key) return false;
                if (filters.scenario_id && q.scenario_id !== filters.scenario_id) return false;
                return true;
              });
              return Promise.resolve({ data: found ? { ...found } : null, error: null });
            }),
            insert: vi.fn((qData: Record<string, unknown>) => {
              qCounter++;
              const record = { id: `question-${qCounter}-uuid`, version: 1, status: 'draft_ai', ...qData };
              insertedQuestions.push(record);
              return {
                select: vi.fn().mockReturnValue({
                  single: vi.fn().mockResolvedValue({ data: record, error: null })
                })
              };
            }),
            update: vi.fn((patch: Record<string, unknown>) => ({
              eq: vi.fn((col: string, val: unknown) => {
                const item = insertedQuestions.find((q) => q[col] === val);
                if (item) Object.assign(item, patch);
                return Promise.resolve({ data: item, error: null });
              })
            }))
          };
          return queryObj;
        }

        if (table === 'question_options') {
          return {
            select: vi.fn((_cols: string) => ({
              eq: vi.fn((_col: string, val: unknown) => {
                const opts = insertedOptions.filter((o) => o.question_id === val);
                return Promise.resolve({ data: opts, error: null });
              })
            })),
            insert: vi.fn((opts: Array<Record<string, unknown>>) => {
              insertedOptions.push(...opts);
              return Promise.resolve({ data: opts, error: null });
            }),
            delete: vi.fn(() => ({
              eq: vi.fn((_col: string, val: unknown) => {
                for (let i = insertedOptions.length - 1; i >= 0; i--) {
                  if (insertedOptions[i].question_id === val) {
                    insertedOptions.splice(i, 1);
                  }
                }
                return Promise.resolve({ data: null, error: null });
              })
            }))
          };
        }

        if (table === 'question_trials') {
          return {
            select: vi.fn(() => ({
              eq: vi.fn((_col: string, val: unknown) => {
                const links = insertedQuestionTrials.filter((qt) => qt.question_id === val);
                const data = links.map((link) => {
                  const trial = insertedTrials.find((t) => t.id === link.trial_id);
                  return { trials: { doi: trial ? (trial.doi as string) : null } };
                });
                return Promise.resolve({ data, error: null });
              })
            })),
            insert: vi.fn((links: Array<{ question_id: string; trial_id: string }>) => {
              insertedQuestionTrials.push(...links);
              return Promise.resolve({ data: links, error: null });
            }),
            delete: vi.fn(() => ({
              eq: vi.fn((_col: string, val: unknown) => {
                for (let i = insertedQuestionTrials.length - 1; i >= 0; i--) {
                  if (insertedQuestionTrials[i].question_id === val) {
                    insertedQuestionTrials.splice(i, 1);
                  }
                }
                return Promise.resolve({ data: null, error: null });
              })
            }))
          };
        }

        if (table === 'question_drugs') {
          return {
            insert: vi.fn((links: Array<{ question_id: string; drug_id: string }>) => {
              insertedQuestionDrugs.push(...links);
              return Promise.resolve({ data: links, error: null });
            }),
            delete: vi.fn(() => ({
              eq: vi.fn((_col: string, val: unknown) => {
                for (let i = insertedQuestionDrugs.length - 1; i >= 0; i--) {
                  if (insertedQuestionDrugs[i].question_id === val) {
                    insertedQuestionDrugs.splice(i, 1);
                  }
                }
                return Promise.resolve({ data: null, error: null });
              })
            }))
          };
        }

        if (table === 'content_versions') {
          return {
            insert: vi.fn((verData: Record<string, unknown>) => {
              insertedContentVersions.push(verData);
              return Promise.resolve({ data: verData, error: null });
            })
          };
        }

        if (table === 'review_events') {
          return {
            insert: vi.fn((eventData: Record<string, unknown>) => {
              insertedReviewEvents.push(eventData);
              return Promise.resolve({ data: eventData, error: null });
            })
          };
        }

        if (table === 'algorithm_nodes') {
          const filters: Record<string, unknown> = {};
          const queryObj = {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn((col: string, val: unknown) => {
              filters[col] = val;
              return queryObj;
            }),
            neq: vi.fn((_col: string, _val: unknown) => {
              return queryObj;
            }),
            maybeSingle: vi.fn().mockImplementation(() => {
              const found = insertedNodes.find((n) => {
                if (filters.scenario_id && n.scenario_id !== filters.scenario_id) return false;
                if (filters.title && n.title !== filters.title) return false;
                if (filters.id && n.id !== filters.id) return false;
                if (filters.sort !== undefined && n.sort !== filters.sort) return false;
                return true;
              });
              return Promise.resolve({ data: found ? { ...found } : null, error: null });
            }),
            insert: vi.fn((payload: Record<string, unknown>) => {
              const rec = { id: `node-${insertedNodes.length + 1}-uuid`, ...payload };
              insertedNodes.push(rec);
              return {
                select: vi.fn().mockReturnValue({
                  single: vi.fn().mockResolvedValue({ data: rec, error: null })
                })
              };
            }),
            update: vi.fn((patch: Record<string, unknown>) => ({
              eq: vi.fn((col: string, val: unknown) => {
                const item = insertedNodes.find((n) => n[col] === val);
                if (item) Object.assign(item, patch);
                return Promise.resolve({ data: item, error: null });
              })
            }))
          };
          return queryObj;
        }

        if (table === 'algorithm_edges') {
          const filters: Record<string, unknown> = {};
          const queryObj = {
            select: vi.fn().mockReturnThis(),
            eq: vi.fn((col: string, val: unknown) => {
              filters[col] = val;
              return queryObj;
            }),
            maybeSingle: vi.fn().mockImplementation(() => {
              const found = insertedEdges.find((e) => {
                if (filters.scenario_id && e.scenario_id !== filters.scenario_id) return false;
                if (filters.from_node && e.from_node !== filters.from_node) return false;
                if (filters.to_node && e.to_node !== filters.to_node) return false;
                return true;
              });
              return Promise.resolve({ data: found ? { ...found } : null, error: null });
            }),
            insert: vi.fn((payload: Record<string, unknown>) => {
              const rec = { id: `edge-${insertedEdges.length + 1}-uuid`, ...payload };
              insertedEdges.push(rec);
              return Promise.resolve({ data: rec, error: null });
            }),
            update: vi.fn((patch: Record<string, unknown>) => ({
              eq: vi.fn((col: string, val: unknown) => {
                const item = insertedEdges.find((e) => e[col] === val);
                if (item) Object.assign(item, patch);
                return Promise.resolve({ data: item, error: null });
              })
            })),
            delete: vi.fn().mockReturnValue({
              eq: vi.fn().mockImplementation((_col: string, _val: unknown) => {
                insertedEdges.length = 0;
                return Promise.resolve({ data: null, error: null });
              })
            })
          };
          return queryObj;
        }

        if (table === 'chapter_nodes') {
          return {
            delete: vi.fn().mockReturnValue({
              eq: vi.fn().mockResolvedValue({ data: null, error: null })
            }),
            upsert: vi.fn((payload: Record<string, unknown>) => {
              insertedChapterNodes.push(payload);
              return Promise.resolve({ data: payload, error: null });
            })
          };
        }

        if (table === 'node_trials') {
          return {
            upsert: vi.fn((payload: Record<string, unknown>) => {
              insertedNodeTrials.push(payload);
              return Promise.resolve({ data: payload, error: null });
            })
          };
        }

        return {
          select: vi.fn().mockReturnThis(),
          insert: vi.fn().mockResolvedValue({ data: null, error: null }),
          update: vi.fn().mockReturnThis(),
          delete: vi.fn().mockReturnValue({ eq: vi.fn().mockResolvedValue({ data: null, error: null }) }),
          eq: vi.fn().mockResolvedValue({ data: null, error: null }),
          maybeSingle: vi.fn().mockResolvedValue({ data: null, error: null }),
          single: vi.fn().mockResolvedValue({ data: null, error: null })
        };
      })
    } as unknown as SupabaseClient;

    return {
      mockClient,
      insertedTrials,
      insertedArms,
      insertedQuestions,
      insertedOptions,
      insertedQuestionTrials,
      insertedQuestionDrugs,
      insertedContentVersions,
      insertedReviewEvents,
      insertedNodes,
      insertedEdges,
      insertedChapterNodes,
      insertedNodeTrials
    };
  }

  it('lote con 1 ensayo y 2 casos que lo citan crea 1 trial, 2 questions y 2 question_trials', async () => {
    const katherineTrial = {
      acronym: 'KATHERINE',
      title: 'Trastuzumab Emtansine for Residual Invasive HER2-Positive Breast Cancer',
      year: 2019,
      phase: 'III',
      n: 1486,
      population: 'Cáncer de mama temprano HER2+ con enfermedad residual invasiva.',
      design: 'Fase III, aleatorizado 1:1, abierto.',
      primary_endpoint: 'iDFS',
      hr: 0.5,
      ci_low: 0.39,
      ci_high: 0.64,
      p_value: '< 0.001',
      key_results: 'iDFS a 3 años 88.3 % vs 77.0 %.',
      practice_change: 'T-DM1 adyuvante reemplazó a trastuzumab ante residual.',
      citation: 'N Engl J Med 2019;380:617-628',
      doi: '10.1056/NEJMoa1814017',
      pmid: '30516102',
      arms: [
        { label: 'T-DM1', description: 'T-DM1 3.6 mg/kg cada 3 semanas.', is_control: false },
        { label: 'Trastuzumab', description: 'Trastuzumab 6 mg/kg cada 3 semanas.', is_control: true }
      ]
    };

    const caso1 = {
      tier: 1,
      title: 'Caso A - HER2+ residual',
      competency: 'treatment_selection',
      difficulty: 2,
      vignette: 'Mujer de 46 años con residual ypT1c. Contexto: recursos óptimos (Tier 1).',
      vignette_data: [{ label: 'Estadio', value: 'ypT1c' }],
      stem: '¿Tratamiento indicado?',
      options: [
        { letter: 'A', body: 'T-DM1 14 ciclos', hint: 'KATHERINE', is_correct: true, explanation: 'Correcto' },
        { letter: 'B', body: 'Trastuzumab solo', hint: 'Control', is_correct: false, explanation: 'Incorrecto' },
        { letter: 'C', body: 'Capecitabina', hint: 'TNBC', is_correct: false, explanation: 'Incorrecto' },
        { letter: 'D', body: 'Observación', hint: 'No', is_correct: false, explanation: 'Incorrecto' },
        { letter: 'E', body: 'Pertuzumab solo', hint: 'No', is_correct: false, explanation: 'Incorrecto' }
      ],
      rationale: 'KATHERINE demostró HR 0.50 en iDFS.',
      guideline_ref: 'NCCN 2026',
      trial_dois: ['10.1056/NEJMoa1814017'],
      drug_names: ['Trastuzumab', 'farmaco-inexistente-123'],
      notes_for_reviewer: 'Notas editoriales caso 1.'
    };

    const caso2 = {
      tier: 2,
      title: 'Caso B - HER2+ residual Tier 2',
      competency: 'treatment_selection',
      difficulty: 2,
      vignette: 'Mujer de 58 años con residual. Contexto: recursos intermedios (Tier 2).',
      vignette_data: [{ label: 'Estadio', value: 'ypT2' }],
      stem: '¿Tratamiento indicado en este centro?',
      options: [
        { letter: 'A', body: 'Trastuzumab 1 año', hint: 'Disponible', is_correct: true, explanation: 'Correcto' },
        { letter: 'B', body: 'T-DM1 14 ciclos', hint: 'No disponible', is_correct: false, explanation: 'Incorrecto' },
        { letter: 'C', body: 'Capecitabina', hint: 'TNBC', is_correct: false, explanation: 'Incorrecto' },
        { letter: 'D', body: 'Observación', hint: 'No', is_correct: false, explanation: 'Incorrecto' },
        { letter: 'E', body: 'Pertuzumab solo', hint: 'No', is_correct: false, explanation: 'Incorrecto' }
      ],
      rationale: 'KATHERINE brazo control fue trastuzumab.',
      guideline_ref: 'ESMO 2026',
      trial_dois: ['10.1056/NEJMoa1814017'],
      drug_names: ['Trastuzumab'],
      notes_for_reviewer: 'Notas editoriales caso 2.'
    };

    const batchFile = path.join(tempDir, 'batch-1trial-2casos.json');
    // Nótese: ponemos los casos primero deliberadamente para probar que el importador ordena 'ensayo' primero
    fs.writeFileSync(batchFile, JSON.stringify([caso1, caso2, katherineTrial]), 'utf8');

    const { mockClient, insertedTrials, insertedArms, insertedQuestions, insertedQuestionTrials, insertedQuestionDrugs } =
      createMockImporterSupabase();

    const report = await importFromPath(batchFile, {
      scenarioSlug: 'her2-temprano',
      client: mockClient
    });

    expect(report.validCount).toBe(3);
    if (report.invalidCount > 0) {
      console.log('Report errors:', JSON.stringify(report.errors, null, 2));
    }
    expect(report.invalidCount).toBe(0);
    expect(report.createdCount).toBe(3);
    expect(insertedTrials).toHaveLength(1);
    expect(insertedArms).toHaveLength(2);
    expect(insertedQuestions).toHaveLength(2);
    expect(insertedQuestionTrials).toHaveLength(2);
    expect(insertedQuestionTrials[0].trial_id).toBe('trial-1-uuid');
    expect(insertedQuestionTrials[1].trial_id).toBe('trial-1-uuid');

    // Comprobar drogas vinculadas y advertencia
    expect(insertedQuestionDrugs).toHaveLength(2);
    expect(report.warnings).toBeDefined();
    expect(report.warnings?.some((w) => w.includes('farmaco-inexistente-123'))).toBe(true);
  });

  it('rechaza una pregunta que cita un DOI inexistente en la BD ni en el lote', async () => {
    const casoConDoiFalso = {
      tier: 1,
      title: 'Caso con DOI Inexistente',
      competency: 'treatment_selection',
      difficulty: 2,
      vignette: 'Paciente HER2+. Contexto: recursos óptimos (Tier 1).',
      vignette_data: [{ label: 'Estadio', value: 'ypT1c' }],
      stem: '¿Tratamiento indicado?',
      options: [
        { letter: 'A', body: 'Opción A', hint: 'A', is_correct: true, explanation: 'Correcto' },
        { letter: 'B', body: 'Opción B', hint: 'B', is_correct: false, explanation: 'Incorrecto' },
        { letter: 'C', body: 'Opción C', hint: 'C', is_correct: false, explanation: 'Incorrecto' },
        { letter: 'D', body: 'Opción D', hint: 'D', is_correct: false, explanation: 'Incorrecto' },
        { letter: 'E', body: 'Opción E', hint: 'E', is_correct: false, explanation: 'Incorrecto' }
      ],
      rationale: 'Cita DOI inexistente 10.9999/nonexistent.trial.doi',
      guideline_ref: 'NCCN 2026',
      trial_dois: ['10.9999/nonexistent.trial.doi'],
      drug_names: ['Trastuzumab'],
      notes_for_reviewer: 'Notas de prueba DOI inexistente'
    };

    const batchFile = path.join(tempDir, 'caso-doi-inexistente.json');
    fs.writeFileSync(batchFile, JSON.stringify([casoConDoiFalso]), 'utf8');

    const { mockClient, insertedQuestions, insertedQuestionTrials } = createMockImporterSupabase();

    const report = await importFromPath(batchFile, {
      scenarioSlug: 'her2-temprano',
      client: mockClient
    });

    expect(report.createdCount).toBe(0);
    expect(report.invalidCount).toBe(1);
    expect(insertedQuestions).toHaveLength(0);
    expect(insertedQuestionTrials).toHaveLength(0);
    expect(report.errors).toHaveLength(1);
    expect(report.errors[0].errors[0]).toContain('10.9999/nonexistent.trial.doi');
  });

  it('lanza error si falta el parámetro obligatorio --scenario para preguntas o casos', async () => {
    const caso = {
      tier: 1,
      title: 'Caso sin escenario',
      competency: 'treatment_selection',
      difficulty: 2,
      vignette: 'Paciente HER2+. Contexto: recursos óptimos (Tier 1).',
      vignette_data: [{ label: 'Estadio', value: 'cT2 cN0' }],
      stem: '¿Tratamiento indicado?',
      options: [
        { letter: 'A', body: 'Opción A', hint: 'A', is_correct: true, explanation: 'Correcto' },
        { letter: 'B', body: 'Opción B', hint: 'B', is_correct: false, explanation: 'Incorrecto' },
        { letter: 'C', body: 'Opción C', hint: 'C', is_correct: false, explanation: 'Incorrecto' },
        { letter: 'D', body: 'Opción D', hint: 'D', is_correct: false, explanation: 'Incorrecto' },
        { letter: 'E', body: 'Opción E', hint: 'E', is_correct: false, explanation: 'Incorrecto' }
      ],
      rationale: 'Justificación.',
      guideline_ref: 'NCCN',
      trial_dois: ['10.1056/NEJMoa1814017'],
      drug_names: ['Trastuzumab'],
      molecular_subtypes: ['luminal_b_her2pos'],
      notes_for_reviewer: 'Nota de revisión'
    };

    const batchFile = path.join(tempDir, 'caso-sin-escenario.json');
    fs.writeFileSync(batchFile, JSON.stringify([caso]), 'utf8');

    const { mockClient } = createMockImporterSupabase();

    // Sin --scenario
    await expect(
      importFromPath(batchFile, {
        client: mockClient
      })
    ).rejects.toThrow(/--scenario/);

    // Con --scenario que no existe en BD
    await expect(
      importFromPath(batchFile, {
        scenarioSlug: 'slug-inexistente-123',
        client: mockClient
      })
    ).rejects.toThrow(/no existe en la base de datos/);
  });

  it('normaliza DOIs y busca con igualdad exacta incluso si el DOI contiene guiones bajos (_)', async () => {
    expect(normalizeDoi('https://doi.org/10.1056/NEJM_oa1814017')).toBe('10.1056/nejm_oa1814017');
    expect(normalizeDoi('doi: 10.1056/NEJM_oa1814017')).toBe('10.1056/nejm_oa1814017');
    expect(normalizeDoi('  10.1056/nejm_oa1814017  ')).toBe('10.1056/nejm_oa1814017');

    const rawDoiWithUnderscore = '10.1056/NEJM_oa1814017';
    const normalizedExpected = '10.1056/nejm_oa1814017';

    const trialWithUnderscore = {
      acronym: 'TEST_UNDERSCORE',
      title: 'Trial With Underscore In DOI',
      year: 2020,
      phase: 'III',
      n: 500,
      population: 'Test pop',
      design: 'Randomized',
      primary_endpoint: 'PFS',
      hr: 0.65,
      ci_low: 0.50,
      ci_high: 0.85,
      ci_level: 95,
      p_value: '< 0.001',
      key_results: 'PFS mejorada',
      practice_change: 'Cambio de estándar',
      citation: 'Test Author et al. 2020',
      doi: rawDoiWithUnderscore,
      pmid: '12345678',
      arms: [
        { label: 'Arm 1', description: 'Drug A', is_control: false },
        { label: 'Arm 2', description: 'Placebo', is_control: true }
      ]
    };

    const caseCitingUnderscore = {
      tier: 1,
      title: 'Caso citando DOI con guión bajo',
      competency: 'treatment_selection',
      difficulty: 2,
      vignette: 'Caso de prueba para DOI con underscore. Contexto: recursos óptimos (Tier 1).',
      vignette_data: [{ label: 'Estadio', value: 'cT1' }],
      stem: '¿Tratamiento indicado?',
      options: [
        { letter: 'A', body: 'T-DM1 14 ciclos', hint: 'A', is_correct: true, explanation: 'Correcto' },
        { letter: 'B', body: 'Trastuzumab solo', hint: 'B', is_correct: false, explanation: 'Incorrecto' },
        { letter: 'C', body: 'Capecitabina', hint: 'C', is_correct: false, explanation: 'Incorrecto' },
        { letter: 'D', body: 'Observación', hint: 'D', is_correct: false, explanation: 'Incorrecto' },
        { letter: 'E', body: 'Pertuzumab solo', hint: 'E', is_correct: false, explanation: 'Incorrecto' }
      ],
      rationale: 'Citando 10.1056/nejm_oa1814017',
      guideline_ref: 'Ref NCCN',
      trial_dois: ['10.1056/NEJM_oa1814017'],
      drug_names: ['Trastuzumab'],
      notes_for_reviewer: 'Notas'
    };

    const batchFile = path.join(tempDir, 'batch-doi-underscore.json');
    fs.writeFileSync(batchFile, JSON.stringify([trialWithUnderscore, caseCitingUnderscore]), 'utf8');

    const { mockClient, insertedTrials, insertedQuestionTrials } = createMockImporterSupabase();

    const report = await importFromPath(batchFile, {
      scenarioSlug: 'her2-temprano',
      client: mockClient
    });

    expect(report.validCount).toBe(2);
    if (report.invalidCount > 0) {
      console.log('Report errors:', JSON.stringify(report.errors, null, 2));
    }
    expect(report.invalidCount).toBe(0);
    expect(report.createdCount).toBe(2);
    expect(insertedTrials[0].doi).toBe(normalizedExpected);
    expect(insertedQuestionTrials).toHaveLength(1);
    expect(insertedQuestionTrials[0].trial_id).toBe(insertedTrials[0].id);
  });

  it('valida e importa correctamente un ensayo de un solo brazo con hr nulo y un único brazo (como APT)', async () => {
    const singleArmTrial = {
      acronym: 'APT',
      title: 'Adjuvant Paclitaxel and Trastuzumab for Node-Negative, HER2-Positive Breast Cancer',
      year: 2015,
      phase: 'II',
      n: 406,
      population: 'Tumores de mama HER2+ ≤ 3 cm con ganglios negativos (pT1-2 pN0 M0).',
      design: 'Fase II, un solo brazo, multicéntrico.',
      primary_endpoint: 'Supervivencia libre de enfermedad invasiva (iDFS)',
      hr: null,
      ci_low: null,
      ci_high: null,
      ci_level: 95,
      p_value: null,
      key_results: 'iDFS a 3 años del 98.7 % (IC 95 % 97.6–99.8).',
      practice_change: 'Desescalar a paclitaxel semanal más trastuzumab en bajo riesgo.',
      citation: 'Tolaney SM, et al. N Engl J Med. 2015;372(2):134-141.',
      doi: '10.1056/NEJMoa1406281',
      pmid: '25564897',
      arms: [
        {
          label: 'Paclitaxel + Trastuzumab',
          description: 'Paclitaxel semanal con trastuzumab x12 luego trastuzumab hasta 1 año.',
          is_control: false
        }
      ]
    };

    const batchFile = path.join(tempDir, 'single-arm-trial.json');
    fs.writeFileSync(batchFile, JSON.stringify([singleArmTrial]), 'utf8');

    const { mockClient, insertedTrials, insertedArms } = createMockImporterSupabase();

    const report = await importFromPath(batchFile, {
      scenarioSlug: 'her2-temprano',
      client: mockClient
    });

    expect(report.validCount).toBe(1);
    if (report.invalidCount > 0) {
      console.log('Report errors:', JSON.stringify(report.errors, null, 2));
    }
    expect(report.invalidCount).toBe(0);
    expect(report.createdCount).toBe(1);
    expect(insertedTrials).toHaveLength(1);
    expect(insertedTrials[0].acronym).toBe('APT');
    expect(insertedTrials[0].hr).toBeNull();
    expect(insertedTrials[0].doi).toBe('10.1056/nejmoa1406281');
    expect(insertedArms).toHaveLength(1);
    expect(insertedArms[0].label).toBe('Paclitaxel + Trastuzumab');
  });

  it('reimportar dos veces el mismo lote no crea filas nuevas ni altera ids ni estados (upsert source_key)', async () => {
    const trial = {
      acronym: 'APT-TEST',
      title: 'Adjuvant Paclitaxel and Trastuzumab',
      year: 2015,
      phase: 'II',
      n: 406,
      population: 'Tumores HER2+ ≤ 3 cm ganglios negativos.',
      design: 'Fase II, un solo brazo.',
      primary_endpoint: 'iDFS',
      hr: null,
      ci_low: null,
      ci_high: null,
      ci_level: 95,
      p_value: null,
      key_results: 'iDFS a 3 años 98.7 %.',
      practice_change: 'Desescalar a paclitaxel semanal más trastuzumab.',
      citation: 'Tolaney SM, et al. 2015.',
      doi: '10.1056/nejmoa1406281',
      pmid: '25564897',
      arms: [{ label: 'TH', description: 'Paclitaxel + trastuzumab', is_control: false }]
    };

    const caseItem = {
      tier: 1,
      competency: 'treatment_selection',
      difficulty: 2,
      title: 'Desescalamiento en HER2+ pequeño',
      vignette: 'Paciente de 58 años con tumor pT1b pN0. Contexto: recursos óptimos.',
      vignette_data: [],
      stem: '¿Cuál es la conducta adyuvante más apropiada?',
      options: [
        { letter: 'A', body: 'Paclitaxel semanal más trastuzumab por 12 semanas seguido de trastuzumab hasta completar 1 año.', hint: 'Basado en APT', is_correct: true, explanation: 'Basado en el ensayo APT.', drugs_used: ['Trastuzumab'] },
        { letter: 'B', body: 'AC-TH estándar.', hint: 'Dosis densas', is_correct: false, explanation: 'Sobretatamiento.', drugs_used: ['Trastuzumab'] },
        { letter: 'C', body: 'Solo observación.', hint: 'Sin terapia', is_correct: false, explanation: 'Incorrecto.', drugs_used: [] },
        { letter: 'D', body: 'Trastuzumab deruxtecan.', hint: 'Anticuerpo conjugado', is_correct: false, explanation: 'No indicado.', drugs_used: [] },
        { letter: 'E', body: 'Pertuzumab más trastuzumab.', hint: 'Doble bloqueo', is_correct: false, explanation: 'Solo en alto riesgo.', drugs_used: ['Trastuzumab', 'Pertuzumab'] }
      ],
      rationale: 'El ensayo APT demostró excelente supervivencia.',
      guideline_ref: 'NCCN 2024',
      trial_dois: ['10.1056/nejmoa1406281'],
      drug_names: ['Trastuzumab'],
      notes_for_reviewer: 'Caso calibrado Tier 1.'
    };

    const batchFile = path.join(tempDir, 'upsert-batch.json');
    fs.writeFileSync(batchFile, JSON.stringify([trial, caseItem]), 'utf8');

    const {
      mockClient,
      insertedTrials,
      insertedQuestions,
      insertedContentVersions,
      insertedReviewEvents
    } = createMockImporterSupabase();

    // 1. Primera importación
    const report1 = await importFromPath(batchFile, {
      scenarioSlug: 'her2-temprano',
      client: mockClient
    });

    expect(report1.validCount).toBe(2);
    expect(report1.createdCount).toBe(2);
    expect(report1.skippedCount).toBe(0);
    expect(insertedTrials).toHaveLength(1);
    expect(insertedQuestions).toHaveLength(1);

    const trialIdBefore = insertedTrials[0].id;
    const qIdBefore = insertedQuestions[0].id;
    const qVersionBefore = insertedQuestions[0].version;

    // Simulamos que el caso fue publicado por el coordinador
    insertedQuestions[0].status = 'published';

    // 2. Segunda importación idéntica
    const report2 = await importFromPath(batchFile, {
      scenarioSlug: 'her2-temprano',
      client: mockClient
    });

    expect(report2.validCount).toBe(2);
    expect(report2.createdCount).toBe(0);
    expect(report2.skippedCount).toBe(2);

    // Los IDs, número de filas y estados deben permanecer inalterados
    expect(insertedTrials).toHaveLength(1);
    expect(insertedQuestions).toHaveLength(1);
    expect(insertedTrials[0].id).toBe(trialIdBefore);
    expect(insertedQuestions[0].id).toBe(qIdBefore);
    expect(insertedQuestions[0].status).toBe('published'); // no cambió su estado
    expect(insertedQuestions[0].version).toBe(qVersionBefore);
    expect(insertedContentVersions).toHaveLength(0);
    expect(insertedReviewEvents).toHaveLength(0);
  });

  it('una clave nueva para un ensayo que ya existe se reconcilia por DOI sin crear versión ni despublicar', async () => {
    const trial = {
      acronym: 'KATHERINE',
      title: 'Trastuzumab Emtansine for Residual Invasive HER2-Positive Breast Cancer',
      year: 2019,
      phase: 'III',
      n: 1486,
      population: 'HER2+ con enfermedad residual post neoadyuvancia',
      design: 'Aleatorizado, fase 3',
      primary_endpoint: 'IDFS',
      hr: 0.5,
      ci_low: 0.39,
      ci_high: 0.64,
      ci_level: 95,
      p_value: '<0.001',
      key_results: 'T-DM1 redujo un 50% el riesgo de recurrencia.',
      practice_change: 'Estándar en enfermedad residual.',
      citation: 'von Minckwitz G, et al. N Engl J Med. 2019.',
      doi: '10.1056/NEJMoa1814017',
      pmid: '30516102',
      arms: [
        { label: 'T-DM1', description: 'T-DM1 cada 3 semanas x14 ciclos.', is_control: false },
        { label: 'Trastuzumab', description: 'Trastuzumab cada 3 semanas x14 ciclos.', is_control: true }
      ]
    };

    const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'importer-reconcile-'));
    const batchFile1 = path.join(tmpDir, 'batch-1.json');
    fs.writeFileSync(batchFile1, JSON.stringify([trial]), 'utf8');

    const {
      mockClient,
      insertedTrials,
      insertedContentVersions,
      insertedReviewEvents
    } = createMockImporterSupabase();

    // 1. Primera importación con source_key batch-1.json#0
    const report1 = await importFromPath(batchFile1, {
      scenarioSlug: 'her2-temprano',
      client: mockClient
    });

    expect(report1.createdCount).toBe(1);
    expect(insertedTrials[0].source_key).toBe('her2-temprano/batch-1.json#0');

    // Publicamos el ensayo
    insertedTrials[0].status = 'published';
    insertedTrials[0].version = 1;

    // 2. Segunda importación desde otro lote con una clave nueva (her2-temprano/batch-2.json#1)
    const batchFile2 = path.join(tmpDir, 'batch-2.json');
    const dummyTrial = {
      ...trial,
      acronym: 'DUMMY-0',
      doi: '10.1000/dummy-0'
    };
    fs.writeFileSync(batchFile2, JSON.stringify([dummyTrial, trial]), 'utf8');

    const report2 = await importFromPath(batchFile2, {
      scenarioSlug: 'her2-temprano',
      client: mockClient
    });

    expect(report2.createdCount).toBe(1); // el dummy
    expect(report2.skippedCount).toBe(1); // KATHERINE fue reconciliado y omitido

    // KATHERINE debe seguir publicado, en versión 1 y con su nueva source_key reconciliada
    const katherine = insertedTrials.find((t) => t.doi === '10.1056/nejmoa1814017');
    expect(katherine).toBeDefined();
    expect(katherine!.status).toBe('published');
    expect(katherine!.version).toBe(1);
    expect(katherine!.source_key).toBe('her2-temprano/batch-2.json#1');

    // No se crearon versiones ni eventos de despublicación
    expect(insertedContentVersions).toHaveLength(0);
    expect(insertedReviewEvents).toHaveLength(0);

    fs.rmSync(tmpDir, { recursive: true, force: true });
  });

  it('si el contenido cambió, crea una nueva versión en content_versions y devuelve la pieza a draft_ai con evento de despublicación', async () => {
    const caseItem = {
      tier: 1,
      competency: 'treatment_selection',
      difficulty: 2,
      title: 'Desescalamiento en HER2+ pequeño',
      vignette: 'Paciente de 58 años con tumor pT1b pN0. Contexto: recursos óptimos.',
      vignette_data: [],
      stem: '¿Cuál es la conducta adyuvante inicial?',
      options: [
        { letter: 'A', body: 'Paclitaxel semanal más trastuzumab por 12 semanas.', hint: 'Basado en APT', is_correct: true, explanation: 'Basado en el ensayo APT.', drugs_used: ['Trastuzumab'] },
        { letter: 'B', body: 'AC-TH estándar.', hint: 'Dosis densas', is_correct: false, explanation: 'Sobretatamiento.', drugs_used: ['Trastuzumab'] },
        { letter: 'C', body: 'Solo observación.', hint: 'Sin terapia', is_correct: false, explanation: 'Incorrecto.', drugs_used: [] },
        { letter: 'D', body: 'Trastuzumab deruxtecan.', hint: 'Anticuerpo conjugado', is_correct: false, explanation: 'No indicado.', drugs_used: [] },
        { letter: 'E', body: 'Pertuzumab más trastuzumab.', hint: 'Doble bloqueo', is_correct: false, explanation: 'Solo en alto riesgo.', drugs_used: ['Trastuzumab', 'Pertuzumab'] }
      ],
      rationale: 'El ensayo APT demostró excelente supervivencia.',
      guideline_ref: 'NCCN 2024',
      trial_dois: ['10.1056/nejmoa1406281'],
      drug_names: ['Trastuzumab'],
      notes_for_reviewer: 'Caso calibrado Tier 1.'
    };

    const batchFile = path.join(tempDir, 'content-change-batch.json');
    fs.writeFileSync(batchFile, JSON.stringify([caseItem]), 'utf8');

    const {
      mockClient,
      insertedTrials,
      insertedQuestions,
      insertedContentVersions,
      insertedReviewEvents
    } = createMockImporterSupabase();

    insertedTrials.push({
      id: 'trial-apt-uuid',
      doi: '10.1056/nejmoa1406281',
      acronym: 'APT'
    });

    // 1. Primera importación
    await importFromPath(batchFile, {
      scenarioSlug: 'her2-temprano',
      client: mockClient
    });

    expect(insertedQuestions).toHaveLength(1);
    insertedQuestions[0].status = 'published';
    insertedQuestions[0].version = 1;

    // 2. Modificamos el contenido del archivo en el inbox
    caseItem.stem = '¿Cuál es la conducta terapéutica adyuvante más apropiada según guías? (MODIFICADA)';
    fs.writeFileSync(batchFile, JSON.stringify([caseItem]), 'utf8');

    const report2 = await importFromPath(batchFile, {
      scenarioSlug: 'her2-temprano',
      client: mockClient
    });

    expect(report2.validCount).toBe(1);
    expect(report2.createdCount).toBe(1); // Actualizó la pieza existente
    expect(report2.skippedCount).toBe(0);

    // Debe conservar el mismo id, pero haber aumentado version y regresado a draft_ai
    expect(insertedQuestions).toHaveLength(1);
    expect(insertedQuestions[0].version).toBe(2);
    expect(insertedQuestions[0].status).toBe('draft_ai');
    expect(insertedQuestions[0].stem).toContain('(MODIFICADA)');

    // Se debió registrar una entrada en content_versions con la versión 1
    expect(insertedContentVersions).toHaveLength(1);
    expect(insertedContentVersions[0].version).toBe(1);
    expect((insertedContentVersions[0].snapshot as Record<string, unknown>).status).toBe('published');

    // Se debió registrar un evento de despublicación en review_events
    expect(insertedReviewEvents).toHaveLength(1);
    expect(insertedReviewEvents[0].to_status).toBe('draft_ai');
    expect(insertedReviewEvents[0].review_note).toContain('Despublicada automáticamente por reimportación');
  });

  it('importa nodos de algoritmo, aristas y vincula chapter_nodes correctamente', async () => {
    const nodeA = {
      kind: 'start',
      kicker: 'Evaluación Inicial',
      title: 'Biopsia Mamaria y Estadificación: RH+/HER2−',
      detail: 'Confirmación histológica',
      regimen_name: '',
      tiers: [1, 3],
      tier_note: 'Aplica en todos los entornos.',
      evidence_level: 'ESMO I, A',
      trial_acronyms: ['BIG 1-98'],
      sort: 1
    };

    const nodeB = {
      kind: 'outcome',
      kicker: 'Terapia Adyuvante',
      title: 'Hormonoterapia Adyuvante Estándar',
      detail: 'Tamoxifeno o Inhibidor de Aromatasa',
      regimen_name: 'Hormonoterapia',
      tiers: [1, 3],
      tier_note: 'Disponible en ambos entornos.',
      evidence_level: 'ESMO I, A',
      trial_acronyms: [],
      sort: 2
    };

    const edge = {
      from_node_title: 'Biopsia Mamaria y Estadificación: RH+/HER2−',
      to_node_title: 'Hormonoterapia Adyuvante Estándar',
      label: 'Inicio de tratamiento',
      tone: 'neutral',
      sort: 1
    };

    const chapter = {
      position: 1,
      title: 'Capítulo 1: Fundamentos Endocrinos',
      era: '2000–presente',
      narrative: 'Narrativa de prueba para el capítulo de aprendizaje clínico.',
      paradigm_shift: 'La hormonoterapia es el estándar indiscutido.',
      reading_minutes: 5,
      trial_acronyms: ['BIG 1-98'],
      drug_names: ['Tamoxifeno'],
      node_titles: ['Biopsia Mamaria y Estadificación: RH+/HER2−']
    };

    const testFile = path.join(tempDir, 'algo-test-batch.json');
    fs.writeFileSync(testFile, JSON.stringify([chapter, nodeA, nodeB, edge]), 'utf8');

    const {
      mockClient,
      insertedNodes,
      insertedEdges,
      insertedChapterNodes
    } = createMockImporterSupabase();

    const report = await importFromPath(testFile, {
      scenarioSlug: 'her2-temprano',
      client: mockClient
    });

    if (report.invalidCount > 0) {
      console.log('Report errors:', JSON.stringify(report.errors, null, 2));
    }
    expect(report.invalidCount).toBe(0);
    expect(report.createdCount).toBe(4); // 1 chapter + 2 nodes + 1 edge

    expect(insertedNodes).toHaveLength(2);
    expect(insertedNodes[0].title).toBe('Biopsia Mamaria y Estadificación: RH+/HER2−');
    expect(insertedNodes[0].status).toBe('draft_ai');
    expect(insertedNodes[1].title).toBe('Hormonoterapia Adyuvante Estándar');

    expect(insertedEdges).toHaveLength(1);
    expect(insertedEdges[0].from_node).toBe(insertedNodes[0].id);
    expect(insertedEdges[0].to_node).toBe(insertedNodes[1].id);
    expect(insertedEdges[0].label).toBe('Inicio de tratamiento');

    expect(insertedChapterNodes).toHaveLength(1);
    expect(insertedChapterNodes[0].chapter_id).toBe('chapter-1-uuid');
    expect(insertedChapterNodes[0].node_id).toBe(insertedNodes[0].id);
  });
});
