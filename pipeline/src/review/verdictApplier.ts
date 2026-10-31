import fs from 'node:fs';
import path from 'node:path';
import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { loadPipelineConfig, PipelineConfig } from '../config/env';
import { validateAgainstSchema } from '../validate/schemaValidator';
import {
  verifySingleQuestion,
  verifySingleFlashcard,
  verifySingleRouteChapter
} from '../verify/verifier';
import { CrossrefClient } from '../verify/clients/crossrefClient';
import { PubMedClient } from '../verify/clients/pubmedClient';
import { getRepoRoot } from '../prompts/promptLoader';

export interface VerdictOptionChange {
  match_body: string;
  body?: string;
  is_correct?: boolean;
  explanation?: string;
}

export interface VerdictChanges {
  vignette?: string;
  stem?: string;
  rationale?: string;
  guideline_ref?: string;
  title?: string;
  front?: string;
  back?: string;
  narrative?: string;
  paradigm_shift?: string;
  options?: VerdictOptionChange[];
}

export interface VerdictItem {
  id: string;
  entity_type?: 'questions' | 'trials' | 'flashcards' | 'route_chapters' | string;
  action: 'approve' | 'edit_and_approve' | 'regen' | 'reject';
  review_note: string;
  changes?: VerdictChanges;
  regen_instructions?: string;
}

export interface VerdictPayload {
  scenario?: string;
  reviewer?: string;
  date?: string;
  note?: string;
  items: VerdictItem[];
}

export interface ApplyVerdictOptions {
  supabase?: SupabaseClient;
  dryRun?: boolean;
}

export interface ApplyVerdictDetail {
  id: string;
  shortId: string;
  entityType: 'questions' | 'trials' | 'flashcards' | 'route_chapters';
  action: string;
  success: boolean;
  finalStatus?: string;
  error?: string;
  titleOrLabel?: string;
}

export interface ApplyVerdictResult {
  filePath: string;
  resultMarkdownPath: string;
  totalItems: number;
  approvedCount: number;
  editedAndApprovedCount: number;
  regenCount: number;
  rejectedCount: number;
  details: ApplyVerdictDetail[];
}

interface ResolvedEntity {
  id: string;
  shortId: string;
  entityType: 'questions' | 'trials' | 'flashcards' | 'route_chapters';
  version: number;
  status: string;
  titleOrLabel: string;
  item: VerdictItem;
}

export async function getAuthenticatedCoordinatorClient(
  configOverride?: Partial<PipelineConfig>
): Promise<SupabaseClient> {
  const config = loadPipelineConfig(configOverride);
  const authClient = createClient(config.supabaseUrl, 'sb_publishable', {
    auth: { autoRefreshToken: false, persistSession: false }
  });

  const email = config.aiCoordinatorEmail || 'coordinador-ia@oncotrainer.local';
  const password = config.aiCoordinatorPassword || process.env.AI_COORDINATOR_PASSWORD || '';

  if (!password) {
    throw new Error(
      `Falta la contraseña del Coordinador IA (AI_COORDINATOR_PASSWORD) en la configuración o .env.local`
    );
  }

  const { data, error } = await authClient.auth.signInWithPassword({
    email,
    password
  });

  if (error || !data.session?.access_token) {
    throw new Error(
      `No se pudo iniciar sesión con la cuenta del Coordinador IA (${email}): ${
        error?.message || 'Token no devuelto'
      }`
    );
  }

  return authClient;
}

export async function applyVerdict(
  verdictFilePath: string,
  options: ApplyVerdictOptions = {}
): Promise<ApplyVerdictResult> {
  const root = getRepoRoot();
  const fullPath = path.isAbsolute(verdictFilePath)
    ? verdictFilePath
    : path.resolve(root, verdictFilePath);

  if (!fs.existsSync(fullPath)) {
    throw new Error(`Archivo de veredicto no encontrado: ${fullPath}`);
  }

  const rawContent = fs.readFileSync(fullPath, 'utf8');
  let parsedJson: unknown;
  try {
    parsedJson = JSON.parse(rawContent);
  } catch (err: unknown) {
    throw new Error(`Error parseando JSON de veredicto: ${(err as Error).message}`);
  }

  // 1. Validar contra el esquema JSON estricto
  const schemaPath = path.resolve(root, 'pipeline/schemas/veredicto.schema.json');
  const valRes = validateAgainstSchema(schemaPath, parsedJson);
  if (!valRes.valid) {
    throw new Error(
      `El archivo de veredicto no cumple el esquema estricto (pipeline/schemas/veredicto.schema.json):\n${valRes.errors
        .map((e) => `  - ${e}`)
        .join('\n')}`
    );
  }

  const rawItems: VerdictItem[] = Array.isArray(parsedJson)
    ? (parsedJson as VerdictItem[])
    : (parsedJson as { items: VerdictItem[] }).items;
  if (!rawItems || rawItems.length === 0) {
    throw new Error('El archivo de veredicto no contiene piezas en items[]');
  }

  // 2. Conectar cliente Supabase con sesión del Coordinador IA (si no se inyectó mock en tests)
  const supabase = options.supabase || (await getAuthenticatedCoordinatorClient());

  // 3. FASE DE VALIDACIÓN PREVIA (TODO O NADA)
  // Verificar existencia de todas las piezas, opciones y viabilidad antes de hacer el primer cambio
  const preValidationErrors: string[] = [];
  const resolvedEntities: ResolvedEntity[] = [];

  for (let i = 0; i < rawItems.length; i++) {
    const item = rawItems[i];
    const itemPrefix = `[Pieza #${i + 1} ID:${item.id}]`;

    try {
      const resolved = await resolveEntity(supabase, item);
      if (!resolved) {
        preValidationErrors.push(`${itemPrefix}: No encontrada en base de datos.`);
        continue;
      }

      // Validaciones específicas por acción
      if (item.action === 'approve') {
        // 1.1 approve solo procede si la pieza está en auto_verified
        if (resolved.status !== 'auto_verified') {
          preValidationErrors.push(
            `${itemPrefix}: La acción 'approve' solo procede si la pieza está en estado 'auto_verified' (estado actual: '${resolved.status}').`
          );
        }

        // 1.1 Y su última corrida de verify no tiene ningún control block fallado
        const query = supabase
          .from('verification_checks')
          .select('check_name, severity, passed, checked_at')
          .eq('entity_type', resolved.entityType)
          .eq('entity_id', resolved.id)
          .eq('version', resolved.version);

        let chkRes: { data: Array<{ check_name: string; severity: string; passed: boolean; checked_at?: string }> | null; error: { message: string } | null };
        if (typeof (query as unknown as Record<string, unknown>).order === 'function') {
          chkRes = await (query as unknown as { order: (col: string, opt: Record<string, unknown>) => Promise<typeof chkRes> }).order('checked_at', { ascending: false });
        } else {
          chkRes = await (query as unknown as Promise<typeof chkRes>);
        }

        if (chkRes.error) {
          preValidationErrors.push(`${itemPrefix}: Error consultando checks de verificación: ${chkRes.error.message}`);
        } else if (!chkRes.data || chkRes.data.length === 0) {
          preValidationErrors.push(
            `${itemPrefix}: La pieza no tiene checks de verificación registrados para su versión actual (v${resolved.version}).`
          );
        } else {
          // Tomar el registro más reciente de cada control
          const latestByName = new Map<string, { check_name: string; severity: string; passed: boolean }>();
          for (const c of chkRes.data) {
            if (!latestByName.has(c.check_name)) {
              latestByName.set(c.check_name, c);
            }
          }
          const failedBlocks = Array.from(latestByName.values()).filter(
            (c) => c.severity === 'block' && !c.passed
          );
          if (failedBlocks.length > 0) {
            const names = failedBlocks.map((c) => c.check_name).join(', ');
            preValidationErrors.push(
              `${itemPrefix}: Tiene controles de verificación 'block' fallados (${names}) en su versión actual v${resolved.version}.`
            );
          }
        }
      }

      if (item.action === 'edit_and_approve') {
        const supported = ['questions', 'flashcards', 'route_chapters'];
        if (!supported.includes(resolved.entityType)) {
          preValidationErrors.push(
            `${itemPrefix}: edit_and_approve solo está soportado para questions, flashcards y route_chapters.`
          );
        }

        if (resolved.entityType === 'questions') {
          if (item.changes?.options && item.changes.options.length > 0) {
            const { data: dbOptions } = await supabase
              .from('question_options')
              .select('letter, body')
              .eq('question_id', resolved.id);

            for (const optChange of item.changes.options) {
              const match = (dbOptions || []).find((o) =>
                normalizeOptionBody(o.body).includes(normalizeOptionBody(optChange.match_body))
              );
              if (!match) {
                preValidationErrors.push(
                  `${itemPrefix}: No se encontró opción con match_body "${optChange.match_body}"`
                );
              }
            }
          }
        } else if (resolved.entityType === 'flashcards') {
          if (!item.changes?.front && !item.changes?.back) {
            preValidationErrors.push(
              `${itemPrefix}: edit_and_approve para flashcards requiere cambios en 'front' o 'back'.`
            );
          }
        } else if (resolved.entityType === 'route_chapters') {
          if (!item.changes?.narrative && !item.changes?.paradigm_shift && !item.changes?.title) {
            preValidationErrors.push(
              `${itemPrefix}: edit_and_approve para route_chapters requiere cambios en 'narrative', 'paradigm_shift' o 'title'.`
            );
          }
        }
      }

      resolvedEntities.push(resolved);
    } catch (err: unknown) {
      preValidationErrors.push(`${itemPrefix}: ${(err as Error).message}`);
    }
  }

  if (preValidationErrors.length > 0) {
    throw new Error(
      `Validación de lote fallida. NINGUNA pieza fue modificada (política transaccional):\n${preValidationErrors
        .map((e) => `  - ${e}`)
        .join('\n')}`
    );
  }

  // 4. FASE DE EJECUCIÓN (Si es dry-run, solo simular)
  if (options.dryRun) {
    const details: ApplyVerdictDetail[] = resolvedEntities.map((re) => ({
      id: re.id,
      shortId: re.shortId,
      entityType: re.entityType,
      action: re.item.action,
      success: true,
      finalStatus: re.item.action === 'approve' || re.item.action === 'edit_and_approve' ? 'published' : re.item.action === 'regen' ? 'changes_requested' : 'rejected',
      titleOrLabel: re.titleOrLabel
    }));

    return {
      filePath: fullPath,
      resultMarkdownPath: fullPath.replace(/\.json$/, '-resultado.md'),
      totalItems: details.length,
      approvedCount: details.filter((d) => d.action === 'approve').length,
      editedAndApprovedCount: details.filter((d) => d.action === 'edit_and_approve').length,
      regenCount: details.filter((d) => d.action === 'regen').length,
      rejectedCount: details.filter((d) => d.action === 'reject').length,
      details
    };
  }

  const executionDetails: ApplyVerdictDetail[] = [];

  for (const re of resolvedEntities) {
    const item = re.item;
    try {
      if (item.action === 'approve') {
        const table = re.entityType;
        const { error } = await supabase
          .from(table)
          .update({
            status: 'published',
            review_note: item.review_note
          })
          .eq('id', re.id);

        if (error) throw new Error(`Error aprobando ${table} ${re.id}: ${error.message}`);

        executionDetails.push({
          id: re.id,
          shortId: re.shortId,
          entityType: re.entityType,
          action: 'approve',
          success: true,
          finalStatus: 'published',
          titleOrLabel: re.titleOrLabel
        });
      } else if (item.action === 'reject') {
        const table = re.entityType;
        const { error } = await supabase
          .from(table)
          .update({
            status: 'rejected',
            review_note: item.review_note
          })
          .eq('id', re.id);

        if (error) throw new Error(`Error rechazando ${table} ${re.id}: ${error.message}`);

        executionDetails.push({
          id: re.id,
          shortId: re.shortId,
          entityType: re.entityType,
          action: 'reject',
          success: true,
          finalStatus: 'rejected',
          titleOrLabel: re.titleOrLabel
        });
      } else if (item.action === 'regen') {
        const table = re.entityType;
        const fullNote = `${item.review_note.trim()}\n\n[Instrucciones del coordinador IA]:\n${(
          item.regen_instructions || ''
        ).trim()}`;

        const { error } = await supabase
          .from(table)
          .update({
            status: 'changes_requested',
            review_note: fullNote
          })
          .eq('id', re.id);

        if (error) throw new Error(`Error marcando regen en ${table} ${re.id}: ${error.message}`);

        executionDetails.push({
          id: re.id,
          shortId: re.shortId,
          entityType: re.entityType,
          action: 'regen',
          success: true,
          finalStatus: 'changes_requested',
          titleOrLabel: re.titleOrLabel
        });
      } else if (item.action === 'edit_and_approve') {
        const changes = item.changes!;

        if (re.entityType === 'questions') {
          const updatePayload: Record<string, unknown> = {};
          if (changes.vignette !== undefined) updatePayload.vignette = changes.vignette;
          if (changes.stem !== undefined) updatePayload.stem = changes.stem;
          if (changes.rationale !== undefined) updatePayload.rationale = changes.rationale;
          if (changes.guideline_ref !== undefined) updatePayload.guideline_ref = changes.guideline_ref;
          if (changes.title !== undefined) updatePayload.title = changes.title;

          if (Object.keys(updatePayload).length > 0) {
            const { error: updErr } = await supabase
              .from('questions')
              .update(updatePayload)
              .eq('id', re.id);
            if (updErr) throw new Error(`Error actualizando campos del caso ${re.id}: ${updErr.message}`);
          }

          if (changes.options && changes.options.length > 0) {
            const { data: dbOptions } = await supabase
              .from('question_options')
              .select('*')
              .eq('question_id', re.id);

            for (const optChange of changes.options) {
              const match = (dbOptions || []).find((o) =>
                normalizeOptionBody(o.body).includes(normalizeOptionBody(optChange.match_body))
              );
              if (!match) {
                throw new Error(`Opción no encontrada para match_body "${optChange.match_body}"`);
              }

              const optUpdate: Record<string, unknown> = {};
              if (optChange.body !== undefined) optUpdate.body = optChange.body;
              if (optChange.is_correct !== undefined) optUpdate.is_correct = optChange.is_correct;
              if (optChange.explanation !== undefined) optUpdate.explanation = optChange.explanation;

              if (Object.keys(optUpdate).length > 0) {
                const { error: optErr } = await supabase
                  .from('question_options')
                  .update(optUpdate)
                  .eq('question_id', re.id)
                  .eq('letter', match.letter);
                if (optErr) throw new Error(`Error actualizando opción ${match.letter}: ${optErr.message}`);
              }
            }
          }

          // Ejecutar verificación automática tras edición
          const { data: updatedQuestion } = await supabase
            .from('questions')
            .select(`
              *,
              question_options (letter, body, hint, is_correct, explanation, drugs_used)
            `)
            .eq('id', re.id)
            .single();

          if (updatedQuestion) {
            const crossref = new CrossrefClient();
            const pubmed = new PubMedClient();
            const verifyReport = await verifySingleQuestion(updatedQuestion, {
              client: supabase,
              crossrefClient: crossref,
              pubmedClient: pubmed
            });
            if (verifyReport.blockFailures.length > 0) {
              throw new Error(
                `Fallo de verificación tras edición (bloqueante): ${verifyReport.blockFailures.join('; ')}`
              );
            }

            if (verifyReport.checks && verifyReport.checks.length > 0) {
              const checkRows = verifyReport.checks.map((c) => ({
                entity_type: 'questions',
                entity_id: re.id,
                version: re.version || 1,
                check_name: c.check_name,
                passed: c.passed,
                severity: c.severity,
                detail: c.detail,
                checked_at: new Date().toISOString()
              }));
              await supabase.from('verification_checks').insert(checkRows);
            }
          }

          // Publicar con el coordinador IA
          const { error: pubErr } = await supabase
            .from('questions')
            .update({
              status: 'published',
              review_note: item.review_note
            })
            .eq('id', re.id);

          if (pubErr) throw new Error(`Error publicando caso editado ${re.id}: ${pubErr.message}`);

          executionDetails.push({
            id: re.id,
            shortId: re.shortId,
            entityType: re.entityType,
            action: 'edit_and_approve',
            success: true,
            finalStatus: 'published',
            titleOrLabel: re.titleOrLabel
          });
        } else if (re.entityType === 'flashcards') {
          const updatePayload: Record<string, unknown> = {};
          if (changes.front !== undefined) updatePayload.front = changes.front;
          if (changes.back !== undefined) updatePayload.back = changes.back;

          if (Object.keys(updatePayload).length > 0) {
            const { error: updErr } = await supabase
              .from('flashcards')
              .update(updatePayload)
              .eq('id', re.id);
            if (updErr) throw new Error(`Error actualizando campos de flashcard ${re.id}: ${updErr.message}`);
          }

          const { data: updatedFc } = await supabase
            .from('flashcards')
            .select('*')
            .eq('id', re.id)
            .single();

          if (updatedFc) {
            const verifyReport = await verifySingleFlashcard(updatedFc, { client: supabase });
            if (verifyReport.blockFailures.length > 0) {
              throw new Error(
                `Fallo de verificación tras edición (bloqueante): ${verifyReport.blockFailures.join('; ')}`
              );
            }

            if (verifyReport.checks && verifyReport.checks.length > 0) {
              const checkRows = verifyReport.checks.map((c) => ({
                entity_type: 'flashcards',
                entity_id: re.id,
                version: re.version || 1,
                check_name: c.check_name,
                passed: c.passed,
                severity: c.severity,
                detail: c.detail,
                checked_at: new Date().toISOString()
              }));
              await supabase.from('verification_checks').insert(checkRows);
            }
          }

          const { error: pubErr } = await supabase
            .from('flashcards')
            .update({
              status: 'published',
              review_note: item.review_note
            })
            .eq('id', re.id);

          if (pubErr) throw new Error(`Error publicando flashcard editada ${re.id}: ${pubErr.message}`);

          executionDetails.push({
            id: re.id,
            shortId: re.shortId,
            entityType: re.entityType,
            action: 'edit_and_approve',
            success: true,
            finalStatus: 'published',
            titleOrLabel: re.titleOrLabel
          });
        } else if (re.entityType === 'route_chapters') {
          const updatePayload: Record<string, unknown> = {};
          if (changes.narrative !== undefined) updatePayload.narrative = changes.narrative;
          if (changes.paradigm_shift !== undefined) updatePayload.paradigm_shift = changes.paradigm_shift;
          if (changes.title !== undefined) updatePayload.title = changes.title;

          if (Object.keys(updatePayload).length > 0) {
            const { error: updErr } = await supabase
              .from('route_chapters')
              .update(updatePayload)
              .eq('id', re.id);
            if (updErr) throw new Error(`Error actualizando campos del capítulo ${re.id}: ${updErr.message}`);
          }

          const { data: updatedRc } = await supabase
            .from('route_chapters')
            .select('*')
            .eq('id', re.id)
            .single();

          if (updatedRc) {
            const verifyReport = await verifySingleRouteChapter(updatedRc, { client: supabase });
            if (verifyReport.blockFailures.length > 0) {
              throw new Error(
                `Fallo de verificación tras edición (bloqueante): ${verifyReport.blockFailures.join('; ')}`
              );
            }

            if (verifyReport.checks && verifyReport.checks.length > 0) {
              const checkRows = verifyReport.checks.map((c) => ({
                entity_type: 'route_chapters',
                entity_id: re.id,
                version: re.version || 1,
                check_name: c.check_name,
                passed: c.passed,
                severity: c.severity,
                detail: c.detail,
                checked_at: new Date().toISOString()
              }));
              await supabase.from('verification_checks').insert(checkRows);
            }
          }

          const { error: pubErr } = await supabase
            .from('route_chapters')
            .update({
              status: 'published',
              review_note: item.review_note
            })
            .eq('id', re.id);

          if (pubErr) throw new Error(`Error publicando capítulo editado ${re.id}: ${pubErr.message}`);

          executionDetails.push({
            id: re.id,
            shortId: re.shortId,
            entityType: re.entityType,
            action: 'edit_and_approve',
            success: true,
            finalStatus: 'published',
            titleOrLabel: re.titleOrLabel
          });
        }
      }
    } catch (err: unknown) {
      executionDetails.push({
        id: re.id,
        shortId: re.shortId,
        entityType: re.entityType,
        action: item.action,
        success: false,
        error: (err as Error).message,
        titleOrLabel: re.titleOrLabel
      });
    }
  }

  // 5. Generar archivo de resultado Markdown
  const resultMarkdownPath = fullPath.replace(/\.json$/, '-resultado.md');
  const resultMarkdown = renderResultMarkdown({
    verdictFilePath: fullPath,
    date: new Date().toISOString(),
    details: executionDetails
  });
  fs.writeFileSync(resultMarkdownPath, resultMarkdown, 'utf8');

  return {
    filePath: fullPath,
    resultMarkdownPath,
    totalItems: executionDetails.length,
    approvedCount: executionDetails.filter((d) => d.action === 'approve' && d.success).length,
    editedAndApprovedCount: executionDetails.filter((d) => d.action === 'edit_and_approve' && d.success).length,
    regenCount: executionDetails.filter((d) => d.action === 'regen' && d.success).length,
    rejectedCount: executionDetails.filter((d) => d.action === 'reject' && d.success).length,
    details: executionDetails
  };
}

async function resolveEntity(
  supabase: SupabaseClient,
  item: VerdictItem
): Promise<ResolvedEntity | null> {
  const cleanId = item.id.trim().toLowerCase();

  // Si especifica entity_type
  if (item.entity_type === 'trials') {
    const t = await findTrial(supabase, cleanId);
    if (!t) return null;
    return {
      id: t.id,
      shortId: t.id.slice(0, 8),
      entityType: 'trials',
      version: t.version,
      status: t.status,
      titleOrLabel: `${t.acronym} (${t.year})`,
      item
    };
  }

  if (item.entity_type === 'questions') {
    const q = await findQuestion(supabase, cleanId);
    if (!q) return null;
    return {
      id: q.id,
      shortId: q.id.slice(0, 8),
      entityType: 'questions',
      version: q.version,
      status: q.status,
      titleOrLabel: q.title || q.stem.slice(0, 50),
      item
    };
  }

  if (item.entity_type === 'flashcards') {
    const fc = await findFlashcard(supabase, cleanId);
    if (!fc) return null;
    return {
      id: fc.id,
      shortId: fc.id.slice(0, 8),
      entityType: 'flashcards',
      version: fc.version,
      status: fc.status,
      titleOrLabel: fc.front.slice(0, 50),
      item
    };
  }

  if (item.entity_type === 'route_chapters') {
    const rc = await findRouteChapter(supabase, cleanId);
    if (!rc) return null;
    return {
      id: rc.id,
      shortId: rc.id.slice(0, 8),
      entityType: 'route_chapters',
      version: rc.version,
      status: rc.status,
      titleOrLabel: rc.title.slice(0, 50),
      item
    };
  }

  // Si no especifica entity_type, buscar en orden: questions, trials, flashcards, route_chapters
  const q = await findQuestion(supabase, cleanId);
  if (q) {
    return {
      id: q.id,
      shortId: q.id.slice(0, 8),
      entityType: 'questions',
      version: q.version,
      status: q.status,
      titleOrLabel: q.title || q.stem.slice(0, 50),
      item
    };
  }

  const t = await findTrial(supabase, cleanId);
  if (t) {
    return {
      id: t.id,
      shortId: t.id.slice(0, 8),
      entityType: 'trials',
      version: t.version,
      status: t.status,
      titleOrLabel: `${t.acronym} (${t.year})`,
      item
    };
  }

  const fc = await findFlashcard(supabase, cleanId);
  if (fc) {
    return {
      id: fc.id,
      shortId: fc.id.slice(0, 8),
      entityType: 'flashcards',
      version: fc.version,
      status: fc.status,
      titleOrLabel: fc.front.slice(0, 50),
      item
    };
  }

  const rc = await findRouteChapter(supabase, cleanId);
  if (rc) {
    return {
      id: rc.id,
      shortId: rc.id.slice(0, 8),
      entityType: 'route_chapters',
      version: rc.version,
      status: rc.status,
      titleOrLabel: rc.title.slice(0, 50),
      item
    };
  }

  return null;
}

async function findQuestion(
  supabase: SupabaseClient,
  cleanId: string
): Promise<{ id: string; version: number; status: string; title: string | null; stem: string } | null> {
  // 1. Buscar por source_key exacto
  const { data: byKey } = await supabase
    .from('questions')
    .select('id, version, status, title, stem')
    .eq('source_key', cleanId);
  if (byKey && byKey.length > 0) {
    if (byKey.length > 1) {
      throw new Error(`source_key '${cleanId}' ambiguo: coincide con ${byKey.length} preguntas.`);
    }
    return byKey[0];
  }

  // 2. Buscar por UUID o prefijo corto
  let query = supabase.from('questions').select('id, version, status, title, stem');

  if (cleanId.length === 36) {
    query = query.eq('id', cleanId);
  } else if (/^[0-9a-f]{8}$/i.test(cleanId)) {
    const minUuid = `${cleanId}-0000-0000-0000-000000000000`;
    const maxUuid = `${cleanId}-ffff-ffff-ffff-ffffffffffff`;
    query = query.gte('id', minUuid).lte('id', maxUuid);
  } else {
    return null;
  }

  const { data, error } = await query;
  if (error || !data || data.length === 0) return null;
  if (data.length > 1) {
    throw new Error(`Prefijo corto '${cleanId}' ambiguo: coincide con ${data.length} preguntas.`);
  }
  return data[0];
}

async function findTrial(
  supabase: SupabaseClient,
  cleanId: string
): Promise<{ id: string; version: number; status: string; acronym: string; year: number } | null> {
  // 1. Buscar por source_key exacto
  const { data: byKey } = await supabase
    .from('trials')
    .select('id, version, status, acronym, year')
    .eq('source_key', cleanId);
  if (byKey && byKey.length > 0) {
    if (byKey.length > 1) {
      throw new Error(`source_key '${cleanId}' ambiguo: coincide con ${byKey.length} ensayos.`);
    }
    return byKey[0];
  }

  // 2. Buscar por UUID o prefijo corto
  let query = supabase.from('trials').select('id, version, status, acronym, year');

  if (cleanId.length === 36) {
    query = query.eq('id', cleanId);
  } else if (/^[0-9a-f]{8}$/i.test(cleanId)) {
    const minUuid = `${cleanId}-0000-0000-0000-000000000000`;
    const maxUuid = `${cleanId}-ffff-ffff-ffff-ffffffffffff`;
    query = query.gte('id', minUuid).lte('id', maxUuid);
  } else {
    return null;
  }

  const { data, error } = await query;
  if (error || !data || data.length === 0) return null;
  if (data.length > 1) {
    throw new Error(`Prefijo corto '${cleanId}' ambiguo: coincide con ${data.length} ensayos.`);
  }
  return data[0];
}

async function findFlashcard(
  supabase: SupabaseClient,
  cleanId: string
): Promise<{ id: string; version: number; status: string; front: string } | null> {
  let query = supabase.from('flashcards').select('id, version, status, front');

  if (cleanId.length === 36) {
    query = query.eq('id', cleanId);
  } else if (/^[0-9a-f]{8}$/i.test(cleanId)) {
    const minUuid = `${cleanId}-0000-0000-0000-000000000000`;
    const maxUuid = `${cleanId}-ffff-ffff-ffff-ffffffffffff`;
    query = query.gte('id', minUuid).lte('id', maxUuid);
  } else {
    return null;
  }

  const { data, error } = await query;
  if (error || !data || data.length === 0) return null;
  if (data.length > 1) {
    throw new Error(`Prefijo corto '${cleanId}' ambiguo: coincide con ${data.length} flashcards.`);
  }
  return data[0];
}

async function findRouteChapter(
  supabase: SupabaseClient,
  cleanId: string
): Promise<{ id: string; version: number; status: string; title: string } | null> {
  let query = supabase.from('route_chapters').select('id, version, status, title');

  if (cleanId.length === 36) {
    query = query.eq('id', cleanId);
  } else if (/^[0-9a-f]{8}$/i.test(cleanId)) {
    const minUuid = `${cleanId}-0000-0000-0000-000000000000`;
    const maxUuid = `${cleanId}-ffff-ffff-ffff-ffffffffffff`;
    query = query.gte('id', minUuid).lte('id', maxUuid);
  } else {
    return null;
  }

  const { data, error } = await query;
  if (error || !data || data.length === 0) return null;
  if (data.length > 1) {
    throw new Error(`Prefijo corto '${cleanId}' ambiguo: coincide con ${data.length} capítulos de ruta.`);
  }
  return data[0];
}

function normalizeOptionBody(text: string): string {
  return (text || '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function renderResultMarkdown(params: {
  verdictFilePath: string;
  date: string;
  details: ApplyVerdictDetail[];
}): string {
  const lines: string[] = [];
  const fileName = path.basename(params.verdictFilePath);
  const total = params.details.length;
  const successes = params.details.filter((d) => d.success).length;
  const failures = params.details.filter((d) => !d.success).length;

  lines.push(`# Resultado de Aplicación de Veredictos · Coordinador Clínico IA`);
  lines.push(`- **Archivo procesado:** \`${fileName}\``);
  lines.push(`- **Fecha y hora:** ${params.date}`);
  lines.push(`- **Total piezas:** ${total}`);
  lines.push(`- **Aplicadas con éxito:** ${successes}`);
  if (failures > 0) {
    lines.push(`- **Fallidas:** ${failures}`);
  }
  lines.push(`- **Actor:** \`coordinador-ia@oncotrainer.local\` (actor_type: \`ai_coordinator\`)`);
  lines.push('');
  lines.push('---');
  lines.push('');
  lines.push('## Detalle por Pieza');
  lines.push('');
  lines.push('| # | ID Corto | Tipo | Acción | Resultado | Estado Final | Título / Identificador | Error |');
  lines.push('|---|---|---|---|---|---|---|---|');

  params.details.forEach((d, idx) => {
    const resBadge = d.success ? '✅ Éxito' : '❌ Fallo';
    const errText = d.error ? d.error.replace(/\|/g, '/') : '-';
    lines.push(
      `| ${idx + 1} | \`${d.shortId}\` | ${d.entityType} | \`${d.action}\` | ${resBadge} | \`${d.finalStatus || '-'}\` | ${d.titleOrLabel || '-'} | ${errText} |`
    );
  });

  lines.push('');
  return lines.join('\n');
}
