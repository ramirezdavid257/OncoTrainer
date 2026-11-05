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
  configOverride?: Partial<PipelineConfig>;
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
  const anonKey = config.supabaseAnonKey || config.supabaseServiceRoleKey;
  const authClient = createClient(config.supabaseUrl, anonKey, {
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
  const config = loadPipelineConfig(options.configOverride);
  const supabase = options.supabase || (await getAuthenticatedCoordinatorClient(options.configOverride));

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
        // 1.1 approve procede si la pieza está en auto_verified (o ya publicada previamente en el lote)
        if (resolved.status !== 'auto_verified' && resolved.status !== 'published') {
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
        if (resolved.status !== 'published' && resolved.status !== 'auto_verified') {
          preValidationErrors.push(
            `${itemPrefix}: edit_and_approve solo procede sobre piezas 'published' o 'auto_verified' (estado actual: '${resolved.status}').`
          );
        }

        // Regla: edit_and_approve sobre piezas 'auto_verified' exige un veredicto firmado por el coordinador
        if (resolved.status === 'auto_verified') {
          const reviewer =
            typeof parsedJson === 'object' && parsedJson !== null && !Array.isArray(parsedJson)
              ? (parsedJson as { reviewer?: string }).reviewer
              : undefined;

          const isCoordinator =
            typeof reviewer === 'string' &&
            reviewer.trim().length > 0 &&
            (reviewer.toLowerCase().includes('coordinador') ||
              reviewer === (config.aiCoordinatorEmail || 'coordinador-ia@oncotrainer.local'));

          if (!isCoordinator) {
            preValidationErrors.push(
              `${itemPrefix}: edit_and_approve sobre piezas 'auto_verified' exige un veredicto firmado por el coordinador (campo 'reviewer').`
            );
          }
        }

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
                normalizeOptionBody(o.body).includes(normalizeOptionBody(optChange.match_body)) ||
                (optChange.body && normalizeOptionBody(o.body).includes(normalizeOptionBody(optChange.body)))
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

  const coordinatorEmail = (parsedJson as Record<string, unknown>).reviewer || config.aiCoordinatorEmail || 'coordinador-ia@oncotrainer.local';
  let coordinatorId: string | null = null;
  try {
    const { data: coordProfile } = await supabase
      .from('profiles')
      .select('id')
      .eq('email', coordinatorEmail)
      .maybeSingle();
    coordinatorId = coordProfile?.id || null;
  } catch {
    coordinatorId = null;
  }

  for (const re of resolvedEntities) {
    const item = re.item;
    try {
      if (item.action === 'approve') {
        const table = re.entityType;
        if (re.status === 'published') {
          executionDetails.push({
            id: re.id,
            shortId: re.shortId,
            entityType: re.entityType,
            action: 'approve (ya publicada)',
            success: true,
            finalStatus: 'published',
            titleOrLabel: re.titleOrLabel
          });
          continue;
        }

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
          // VERSIONADO SIN TOCAR EL HISTORIAL:
          // edit_and_approve genera una versión nueva (version + 1), la anterior pasa a superseded
          // conservando su texto original byte a byte, y los cambios se aplican SOLO sobre la copia nueva.
          const { data: oldQ, error: fetchQErr } = await supabase
            .from('questions')
            .select('*')
            .eq('id', re.id)
            .single();
          if (fetchQErr || !oldQ) {
            throw new Error(`Error obteniendo caso ${re.id}: ${fetchQErr?.message}`);
          }

          const { data: oldOptions, error: fetchOptErr } = await supabase
            .from('question_options')
            .select('*')
            .eq('question_id', re.id);
          if (fetchOptErr || !oldOptions) {
            throw new Error(`Error obteniendo opciones de caso ${re.id}: ${fetchOptErr?.message}`);
          }

          const { data: oldTrials } = await supabase
            .from('question_trials')
            .select('*')
            .eq('question_id', re.id);

          const { data: oldDrugs } = await supabase
            .from('question_drugs')
            .select('*')
            .eq('question_id', re.id);

          const newId = crypto.randomUUID();
          const newVersion = (oldQ.version || 1) + 1;

          // 1. Pasar versión previa a superseded PRIMERO para liberar el índice único de source_key
          // La fila anterior NO se modifica salvo status y review_note (conserva texto original byte a byte).
          const { error: superErr } = await supabase
            .from('questions')
            .update({
              status: 'superseded',
              review_note: `Reemplazada por v${newVersion} (${newId}) tras edit_and_approve del coordinador.`
            })
            .eq('id', re.id);
          if (superErr) throw new Error(`Error pasando a superseded versión previa ${re.id}: ${superErr.message}`);

          await supabase.from('review_events').insert({
            entity_type: 'questions',
            entity_id: re.id,
            version: oldQ.version || 1,
            from_status: oldQ.status,
            to_status: 'superseded',
            note: `Reemplazada por v${newVersion} (${newId}) tras edit_and_approve del coordinador.`
          });

          // 2. Insertar nueva versión en draft_ai con los cambios aplicados
          const newQuestionPayload = {
            id: newId,
            kind: oldQ.kind,
            scenario_id: oldQ.scenario_id,
            chapter_id: oldQ.chapter_id,
            tier: oldQ.tier,
            competency: oldQ.competency,
            difficulty: oldQ.difficulty,
            title: changes.title !== undefined ? changes.title : oldQ.title,
            vignette: changes.vignette !== undefined ? changes.vignette : oldQ.vignette,
            vignette_data: oldQ.vignette_data,
            stem: changes.stem !== undefined ? changes.stem : oldQ.stem,
            rationale: changes.rationale !== undefined ? changes.rationale : oldQ.rationale,
            guideline_ref: changes.guideline_ref !== undefined ? changes.guideline_ref : oldQ.guideline_ref,
            source_key: oldQ.source_key,
            version: newVersion,
            status: 'draft_ai',
            generation_job_id: oldQ.generation_job_id,
            molecular_subtypes: oldQ.molecular_subtypes
          };

          const { error: insQErr } = await supabase.from('questions').insert(newQuestionPayload);
          if (insQErr) throw new Error(`Error insertando nueva versión v${newVersion} de pregunta ${re.id}: ${insQErr.message}`);

          // 3. Insertar opciones con cambios aplicados SOLO sobre la nueva versión
          const newOptionsPayload = oldOptions.map((o: Record<string, unknown>) => {
            let body = String(o.body || '');
            let is_correct = Boolean(o.is_correct);
            let explanation = String(o.explanation || '');

            if (changes.options) {
              for (const optChange of changes.options) {
                if (normalizeOptionBody(body).includes(normalizeOptionBody(optChange.match_body))) {
                  if (optChange.body !== undefined) body = optChange.body;
                  if (optChange.is_correct !== undefined) is_correct = optChange.is_correct;
                  if (optChange.explanation !== undefined) explanation = optChange.explanation;
                }
              }
            }

            return {
              question_id: newId,
              letter: o.letter,
              body,
              hint: o.hint,
              is_correct,
              explanation
            };
          });

          const { error: insOptErr } = await supabase.from('question_options').insert(newOptionsPayload);
          if (insOptErr) throw new Error(`Error insertando opciones para v${newVersion} de pregunta ${re.id}: ${insOptErr.message}`);

          if (oldTrials && oldTrials.length > 0) {
            const newTrials = oldTrials.map((t: Record<string, unknown>) => ({ question_id: newId, trial_id: t.trial_id }));
            await supabase.from('question_trials').insert(newTrials);
          }
          if (oldDrugs && oldDrugs.length > 0) {
            const newDrugs = oldDrugs.map((d: Record<string, unknown>) => ({ question_id: newId, drug_id: d.drug_id, role: d.role, tier: d.tier }));
            await supabase.from('question_drugs').insert(newDrugs);
          }

          // 4. Ejecutar verificación automática sobre la nueva versión
          const newQuestion = {
            ...newQuestionPayload,
            question_options: newOptionsPayload
          };

          const crossref = new CrossrefClient();
          const pubmed = new PubMedClient();
          const verifyReport = await verifySingleQuestion(newQuestion, {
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
              entity_id: newId,
              version: newVersion,
              check_name: c.check_name,
              passed: c.passed,
              severity: c.severity,
              detail: c.detail,
              checked_at: new Date().toISOString()
            }));
            const { error: chkInsErr } = await supabase.from('verification_checks').insert(checkRows);
            if (chkInsErr) throw new Error(`Error insertando checks para nueva versión ${newId}: ${chkInsErr.message}`);
          }

          // 5. Publicar nueva versión con la firma del revisor
          const { error: pubErr } = await supabase
            .from('questions')
            .update({
              status: 'published',
              review_note: item.review_note,
              reviewed_by: coordinatorId,
              reviewed_at: new Date().toISOString(),
              published_at: new Date().toISOString()
            })
            .eq('id', newId);
          if (pubErr) throw new Error(`Error publicando nueva versión ${newId}: ${pubErr.message}`);

          await supabase.from('review_events').insert({
            entity_type: 'questions',
            entity_id: newId,
            version: newVersion,
            from_status: 'draft_ai',
            to_status: 'published',
            note: item.review_note
          });

          executionDetails.push({
            id: newId,
            shortId: newId.slice(0, 8),
            entityType: re.entityType,
            action: 'edit_and_approve',
            success: true,
            finalStatus: 'published',
            titleOrLabel: newQuestionPayload.title || re.titleOrLabel
          });
        } else if (re.entityType === 'flashcards') {
          // VERSIONADO DE FLASHCARDS:
          // edit_and_approve genera una versión nueva (version + 1), la anterior pasa a superseded
          // conservando front y back originales byte a byte, y los cambios se aplican sobre la copia nueva.
          const { data: oldFc, error: fetchFcErr } = await supabase
            .from('flashcards')
            .select('*')
            .eq('id', re.id)
            .single();
          if (fetchFcErr || !oldFc) {
            throw new Error(`Error obteniendo flashcard ${re.id}: ${fetchFcErr?.message}`);
          }

          const newId = crypto.randomUUID();
          const newVersion = (oldFc.version || 1) + 1;

          // 1. Pasar versión previa a superseded
          const { error: superErr } = await supabase
            .from('flashcards')
            .update({
              status: 'superseded',
              review_note: `Reemplazada por v${newVersion} (${newId}) tras edit_and_approve del coordinador.`
            })
            .eq('id', re.id);
          if (superErr) throw new Error(`Error pasando a superseded flashcard previa ${re.id}: ${superErr.message}`);

          await supabase.from('review_events').insert({
            entity_type: 'flashcards',
            entity_id: re.id,
            version: oldFc.version || 1,
            from_status: oldFc.status,
            to_status: 'superseded',
            note: `Reemplazada por v${newVersion} (${newId}) tras edit_and_approve del coordinador.`
          });

          // 2. Insertar nueva versión en draft_ai con los cambios aplicados
          const newFcPayload = {
            id: newId,
            block_id: oldFc.block_id,
            deck: oldFc.deck,
            scenario_id: oldFc.scenario_id,
            drug_id: oldFc.drug_id,
            trial_id: oldFc.trial_id,
            toxicity_id: oldFc.toxicity_id,
            front: changes.front !== undefined ? changes.front : oldFc.front,
            back: changes.back !== undefined ? changes.back : oldFc.back,
            detail: oldFc.detail,
            status: 'draft_ai',
            version: newVersion,
            origin: oldFc.origin,
            generation_job_id: oldFc.generation_job_id
          };

          const { error: insFcErr } = await supabase.from('flashcards').insert(newFcPayload);
          if (insFcErr) throw new Error(`Error insertando nueva versión v${newVersion} de flashcard ${re.id}: ${insFcErr.message}`);

          // 3. Ejecutar verificación automática sobre la nueva versión
          const verifyReport = await verifySingleFlashcard(newFcPayload as Record<string, unknown>, {
            client: supabase
          });
          if (verifyReport.blockFailures.length > 0) {
            throw new Error(
              `Fallo de verificación tras edición (bloqueante): ${verifyReport.blockFailures.join('; ')}`
            );
          }

            if (verifyReport.checks && verifyReport.checks.length > 0) {
              const checkRows = verifyReport.checks.map((c) => ({
                entity_type: 'flashcards',
                entity_id: newId,
                version: newVersion,
                check_name: c.check_name,
                passed: c.passed,
                severity: c.severity,
                detail: c.detail,
                checked_at: new Date().toISOString()
              }));
              await supabase.from('verification_checks').insert(checkRows);
            }

          // 4. Publicar nueva versión
          const { error: pubErr } = await supabase
            .from('flashcards')
            .update({
              status: 'published',
              review_note: item.review_note,
              reviewed_by: coordinatorId,
              reviewed_at: new Date().toISOString(),
              published_at: new Date().toISOString()
            })
            .eq('id', newId);

          if (pubErr) throw new Error(`Error publicando flashcard editada ${newId}: ${pubErr.message}`);

          await supabase.from('review_events').insert({
            entity_type: 'flashcards',
            entity_id: newId,
            version: newVersion,
            from_status: 'draft_ai',
            to_status: 'published',
            note: item.review_note
          });

          executionDetails.push({
            id: newId,
            shortId: newId.slice(0, 8),
            entityType: re.entityType,
            action: 'edit_and_approve',
            success: true,
            finalStatus: 'published',
            titleOrLabel: newFcPayload.front || re.titleOrLabel
          });
        } else if (re.entityType === 'route_chapters') {
          // VERSIONADO DE CAPÍTULOS DE RUTA:
          // edit_and_approve genera una versión nueva (version + 1), la anterior pasa a superseded
          // conservando narrative, paradigm_shift y title byte a byte, y los cambios se aplican sobre la nueva copia.
          const { data: oldRc, error: fetchRcErr } = await supabase
            .from('route_chapters')
            .select('*')
            .eq('id', re.id)
            .single();
          if (fetchRcErr || !oldRc) {
            throw new Error(`Error obteniendo capítulo ${re.id}: ${fetchRcErr?.message}`);
          }

          const newId = crypto.randomUUID();
          const newVersion = (oldRc.version || 1) + 1;

          // 1. Pasar versión previa a superseded
          const { error: superErr } = await supabase
            .from('route_chapters')
            .update({
              status: 'superseded',
              review_note: `Reemplazada por v${newVersion} (${newId}) tras edit_and_approve del coordinador.`
            })
            .eq('id', re.id);
          if (superErr) throw new Error(`Error pasando a superseded capítulo previo ${re.id}: ${superErr.message}`);

          await supabase.from('review_events').insert({
            entity_type: 'route_chapters',
            entity_id: re.id,
            version: oldRc.version || 1,
            from_status: oldRc.status,
            to_status: 'superseded',
            note: `Reemplazada por v${newVersion} (${newId}) tras edit_and_approve del coordinador.`
          });

          // 2. Insertar nueva versión en draft_ai con los cambios aplicados
          const newRcPayload = {
            id: newId,
            scenario_id: oldRc.scenario_id,
            position: oldRc.position,
            title: changes.title !== undefined ? changes.title : oldRc.title,
            era: oldRc.era,
            narrative: changes.narrative !== undefined ? changes.narrative : oldRc.narrative,
            paradigm_shift: changes.paradigm_shift !== undefined ? changes.paradigm_shift : oldRc.paradigm_shift,
            reading_minutes: oldRc.reading_minutes,
            status: 'draft_ai',
            version: newVersion,
            origin: oldRc.origin,
            generation_job_id: oldRc.generation_job_id
          };

          const { error: insRcErr } = await supabase.from('route_chapters').insert(newRcPayload);
          if (insRcErr) throw new Error(`Error insertando nueva versión v${newVersion} de capítulo ${re.id}: ${insRcErr.message}`);

          // 3. Copiar relaciones chapter_trials y chapter_drugs
          const { data: oldTrials } = await supabase.from('chapter_trials').select('*').eq('chapter_id', re.id);
          if (oldTrials && oldTrials.length > 0) {
            await supabase.from('chapter_trials').insert(
              oldTrials.map((t: Record<string, unknown>) => ({ ...t, chapter_id: newId }))
            );
          }
          const { data: oldDrugs } = await supabase.from('chapter_drugs').select('*').eq('chapter_id', re.id);
          if (oldDrugs && oldDrugs.length > 0) {
            await supabase.from('chapter_drugs').insert(
              oldDrugs.map((d: Record<string, unknown>) => ({ ...d, chapter_id: newId }))
            );
          }

          // 4. Ejecutar verificación automática sobre la nueva versión
          const verifyReport = await verifySingleRouteChapter(newRcPayload as Record<string, unknown>, {
            client: supabase
          });
          if (verifyReport.blockFailures.length > 0) {
            throw new Error(
              `Fallo de verificación tras edición (bloqueante): ${verifyReport.blockFailures.join('; ')}`
            );
          }

            if (verifyReport.checks && verifyReport.checks.length > 0) {
              const checkRows = verifyReport.checks.map((c) => ({
                entity_type: 'route_chapters',
                entity_id: newId,
                version: newVersion,
                check_name: c.check_name,
                passed: c.passed,
                severity: c.severity,
                detail: c.detail,
                checked_at: new Date().toISOString()
              }));
              await supabase.from('verification_checks').insert(checkRows);
            }

          // 5. Publicar nueva versión
          const { error: pubErr } = await supabase
            .from('route_chapters')
            .update({
              status: 'published',
              review_note: item.review_note,
              reviewed_by: coordinatorId,
              reviewed_at: new Date().toISOString(),
              published_at: new Date().toISOString()
            })
            .eq('id', newId);

          if (pubErr) throw new Error(`Error publicando capítulo editado ${newId}: ${pubErr.message}`);

          await supabase.from('review_events').insert({
            entity_type: 'route_chapters',
            entity_id: newId,
            version: newVersion,
            from_status: 'draft_ai',
            to_status: 'published',
            note: item.review_note
          });

          executionDetails.push({
            id: newId,
            shortId: newId.slice(0, 8),
            entityType: re.entityType,
            action: 'edit_and_approve',
            success: true,
            finalStatus: 'published',
            titleOrLabel: newRcPayload.title || re.titleOrLabel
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
