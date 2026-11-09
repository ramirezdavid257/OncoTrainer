-- Pruebas de comportamiento del esquema. Cada bloque falla con un mensaje claro si algo no cumple.
\set ON_ERROR_STOP 1
\set QUIET 1
\pset tuples_only on

-- Usuarios de prueba
insert into auth.users (id, email, raw_user_meta_data) values
  ('00000000-0000-0000-0000-0000000000e1', 'editor@test',  '{"full_name":"Editor"}'),
  ('00000000-0000-0000-0000-0000000000a1', 'r1@test',      '{"full_name":"Residente Uno"}'),
  ('00000000-0000-0000-0000-0000000000a2', 'r2@test',      '{"full_name":"Residente Dos"}'),
  ('00000000-0000-0000-0000-0000000000b1', 's1@test',      '{"full_name":"Especialista"}'),
  ('00000000-0000-0000-0000-0000000000c1', 'v1@test',      '{"full_name":"Validador Mama"}');
update public.profiles set role = 'editor'     where id = '00000000-0000-0000-0000-0000000000e1';
update public.profiles set role = 'specialist' where id = '00000000-0000-0000-0000-0000000000b1';
update public.profiles set role = 'validator'  where id = '00000000-0000-0000-0000-0000000000c1';
insert into public.validator_blocks select '00000000-0000-0000-0000-0000000000c1', id from public.blocks where slug = 'mama';
select 'ok  perfiles creados por trigger: ' || count(*) from public.profiles;

-- ---------------------------------------------------------------------------
-- 1. Fábrica: ensayo no se publica sin DOI verificado; pregunta exige 5 opciones / 1 correcta
-- ---------------------------------------------------------------------------
update public.scenarios set status = 'published';
update public.pathologies set status = 'published';

insert into public.drug_families (id, slug, name, short_label, status) values
  ('10000000-0000-0000-0000-000000000001', 'adc', 'Anticuerpos conjugados', 'ADC', 'published');
insert into public.drugs (id, family_id, generic_name, abbreviation, brand_names, status) values
  ('20000000-0000-0000-0000-000000000001', '10000000-0000-0000-0000-000000000001', 'Trastuzumab emtansina', 'T-DM1', '{Kadcyla}', 'draft_ai');
insert into public.trials (id, acronym, title, year, doi, status) values
  ('30000000-0000-0000-0000-000000000001', 'KATHERINE', 'Trastuzumab Emtansine for Residual Invasive HER2-Positive Breast Cancer', 2019, '10.1056/NEJMoa1814017', 'in_review');

do $$ begin
  begin
    update public.trials set status = 'published' where acronym = 'KATHERINE';
    raise exception 'FALLO: se publicó un ensayo sin DOI verificado';
  exception when others then
    if sqlerrm like 'FALLO%' then raise; end if;
  end;
end $$;

-- Sin sesión (auth.uid() = null), update a published debe fallar aunque el DOI esté verificado
do $$ begin
  begin
    update public.trials set doi_verified = true, status = 'published' where acronym = 'KATHERINE';
    raise exception 'FALLO: se permitió publicar un ensayo sin sesión humana (auth.uid() = null)';
  exception when others then
    if sqlerrm like 'FALLO%' then raise; end if;
  end;
end $$;

-- Con sesión de editor y DOI verificado debe pasar (requiere check registrado para la versión actual)
insert into public.verification_checks (entity_type, entity_id, version, check_name, passed, severity)
values ('trials', '30000000-0000-0000-0000-000000000001', 1, 'doi_exists', true, 'block');

select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000e1', false);
update public.trials set doi_verified = true, status = 'published' where acronym = 'KATHERINE';
select set_config('request.jwt.claim.sub', '', false);
select 'ok  ensayo publicado solo con sesión de editor y DOI verificado';

-- Verificación de ci_level (default 95, acepta 90, rechaza fuera de rango)
do $$ begin
  assert (select ci_level from public.trials where acronym = 'KATHERINE') = 95, 'FALLO: ci_level por defecto no es 95';
end $$;

insert into public.trials (acronym, title, year, doi, ci_level, status) values
  ('PERSEPHONE-TEST', 'Persephone Trial', 2019, '10.1016/s0140-6736(19)31279-7', 90, 'draft_ai');

do $$ begin
  assert (select ci_level from public.trials where acronym = 'PERSEPHONE-TEST') = 90, 'FALLO: ci_level 90 no se guardó';
  begin
    insert into public.trials (acronym, title, year, doi, ci_level) values ('INVALID-CI', 'Trial', 2020, '10.1000/invalid-ci', 75);
    raise exception 'FALLO: se permitió ci_level < 80';
  exception when others then
    if sqlerrm like 'FALLO%' then raise; end if;
  end;
end $$;
delete from public.trials where acronym = 'PERSEPHONE-TEST';
select 'ok  ci_level: default 95, acepta 90 y rechaza valores fuera de [80, 99]';

insert into public.questions (id, kind, scenario_id, tier, competency, title, vignette, stem, rationale, status)
select '40000000-0000-0000-0000-000000000001', 'clinical_case', s.id, 1, 'treatment_selection',
       'HER2+ con enfermedad residual', 'Mujer de 48 años, HER2+, enfermedad residual tras TCHP.',
       '¿Cuál es la estrategia adyuvante recomendada?', 'KATHERINE: T-DM1 reduce 50 % el riesgo de recurrencia invasiva.', 'draft_ai'
from public.scenarios s where s.slug = 'her2-temprano';

insert into public.question_options (question_id, letter, body, is_correct, explanation) values
  ('40000000-0000-0000-0000-000000000001', 'A', 'Continuar trastuzumab + pertuzumab', false, 'Subóptimo con enfermedad residual'),
  ('40000000-0000-0000-0000-000000000001', 'B', 'Suspender anti-HER2', false, 'Omitir anti-HER2 empeora la supervivencia'),
  ('40000000-0000-0000-0000-000000000001', 'C', 'Cambiar a T-DM1 × 14 ciclos', true, 'KATHERINE'),
  ('40000000-0000-0000-0000-000000000001', 'D', 'Antraciclinas de rescate', false, 'Sin evidencia');

do $$ begin
  begin
    update public.questions set status = 'published' where id = '40000000-0000-0000-0000-000000000001';
    raise exception 'FALLO: se publicó una pregunta con 4 opciones';
  exception when others then
    if sqlerrm like 'FALLO%' then raise; end if;
  end;
end $$;

do $$ begin
  begin
    insert into public.question_options (question_id, letter, body, is_correct, explanation)
    values ('40000000-0000-0000-0000-000000000001', 'E', 'Otra correcta', true, 'x');
    raise exception 'FALLO: se aceptaron dos opciones correctas';
  exception when unique_violation then null;
  end;
end $$;

insert into public.question_options (question_id, letter, body, is_correct, explanation) values
  ('40000000-0000-0000-0000-000000000001', 'E', 'Neratinib sin T-DM1', false, 'ExteNET no sustituye a T-DM1');

do $$ begin
  begin
    update public.questions set status = 'published' where id = '40000000-0000-0000-0000-000000000001';
    raise exception 'FALLO: se publicó una pregunta sin ensayo';
  exception when others then
    if sqlerrm like 'FALLO%' then raise; end if;
  end;
end $$;

insert into public.question_trials values ('40000000-0000-0000-0000-000000000001', '30000000-0000-0000-0000-000000000001');

insert into public.verification_checks (entity_type, entity_id, version, check_name, passed, severity)
values ('questions', '40000000-0000-0000-0000-000000000001', 1, 'options_count', true, 'block');

select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000e1', false);
update public.questions set status = 'published', review_note = 'Revisada' where id = '40000000-0000-0000-0000-000000000001';
select set_config('request.jwt.claim.sub', '', false);

do $$
declare n int; snap jsonb; rb uuid;
begin
  select count(*) into n from public.review_events where entity_id = '40000000-0000-0000-0000-000000000001';
  assert n = 2, 'FALLO: bitácora esperaba 2 eventos (creada, publicada), hay ' || n;
  select reviewed_by into rb from public.questions where id = '40000000-0000-0000-0000-000000000001';
  assert rb = '00000000-0000-0000-0000-0000000000e1', 'FALLO: reviewed_by no registró al editor';
  select snapshot into snap from public.content_versions where entity_id = '40000000-0000-0000-0000-000000000001' and version = 1;
  assert jsonb_array_length(snap -> 'options') = 5, 'FALLO: la foto publicada no incluye las 5 opciones';
end $$;
select 'ok  reglas de publicación, bitácora y foto versionada';

-- ---------------------------------------------------------------------------
-- 2. Estudiante: no ve la respuesta antes de responder
-- ---------------------------------------------------------------------------
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000a1', false);
set role authenticated;

do $$
declare n int;
begin
  select count(*) into n from public.questions;
  assert n = 0, 'FALLO: un residente lee la tabla questions';
  select count(*) into n from public.question_options;
  assert n = 0, 'FALLO: un residente lee is_correct';
  select count(*) into n from public.questions_public;
  assert n = 1, 'FALLO: questions_public debería mostrar 1';
  select count(*) into n from public.question_options_public;
  assert n = 5, 'FALLO: question_options_public debería mostrar 5';
  select count(*) into n from public.drugs;
  assert n = 0, 'FALLO: un residente ve un fármaco en borrador';
  select count(*) into n from public.trials;
  assert n = 1, 'FALLO: un residente no ve el ensayo publicado';
  begin
    perform public.get_question_feedback('40000000-0000-0000-0000-000000000001');
    raise exception 'FALLO: feedback visible antes de responder';
  exception when others then
    if sqlerrm like 'FALLO%' then raise; end if;
  end;
end $$;
select 'ok  el residente no ve la respuesta ni borradores';

do $$
declare r record; fb jsonb;
begin
  select * into r from public.answer_question('40000000-0000-0000-0000-000000000001', 'c', 'study');
  assert r.is_correct and r.correct_letter = 'C' and r.xp_awarded = 15, 'FALLO: respuesta correcta mal calificada';
  select * into r from public.answer_question('40000000-0000-0000-0000-000000000001', 'A', 'study');
  assert not r.is_correct and r.xp_awarded = 0, 'FALLO: el segundo intento no debe sumar XP';
  fb := public.get_question_feedback('40000000-0000-0000-0000-000000000001');
  assert jsonb_array_length(fb -> 'options') = 5 and fb ->> 'rationale' is not null, 'FALLO: feedback incompleto';
end $$;
select 'ok  answer_question califica en el servidor y da XP solo al primer intento';

do $$ begin
  begin
    insert into public.drugs (generic_name) values ('Inventado');
    raise exception 'FALLO: un residente escribió contenido';
  exception when insufficient_privilege then null;
  end;
  begin
    update public.profiles set role = 'admin' where id = auth.uid();
    raise exception 'FALLO: un residente se subió el rol';
  exception when others then
    if sqlerrm like 'FALLO%' then raise; end if;
  end;
  begin
    update public.profiles set role = 'editor' where id = auth.uid();
    raise exception 'FALLO: un residente se convirtió en editor';
  exception when others then
    if sqlerrm like 'FALLO%' then raise; end if;
  end;
  begin
    perform public.award_xp(auth.uid(), 9999, 'trampa');
    raise exception 'FALLO: un residente se dio XP';
  exception when insufficient_privilege then null;
  end;

  -- Preferencias: usuario autenticado actualiza theme y sound_enabled vía RPC set_preferences
  perform public.set_preferences('oscuro', false);
  if not exists (select 1 from public.profiles where id = auth.uid() and theme = 'oscuro' and sound_enabled = false) then
    raise exception 'FALLO: set_preferences no persistió las preferencias correctamente';
  end if;

  -- Tema inválido debe ser rechazado
  begin
    perform public.set_preferences('tema_inventado', true);
    raise exception 'FALLO: set_preferences aceptó un tema inválido';
  exception when others then
    if sqlerrm like 'FALLO%' then raise; end if;
  end;

  -- Usuario puede actualizar sus datos de perfil/onboarding normales
  update public.profiles set institution = 'Hospital Clínico Central' where id = auth.uid();
  if not exists (select 1 from public.profiles where id = auth.uid() and institution = 'Hospital Clínico Central') then
    raise exception 'FALLO: no se pudo actualizar institution del propio perfil';
  end if;
end $$;
select 'ok  el residente no escribe contenido, no cambia su rol ni se da XP';
reset role;

-- ---------------------------------------------------------------------------
-- 3. Flashcards SM-2
-- ---------------------------------------------------------------------------
insert into public.flashcards (id, block_id, deck, front, back, status)
select '50000000-0000-0000-0000-000000000001', id, 'pharmacology', '¿Diana de T-DM1?', 'HER2 (conjugado con DM1)', 'published'
from public.blocks where slug = 'mama';

select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000a1', false);
set role authenticated;
do $$
declare r record;
begin
  select * into r from public.review_flashcard('50000000-0000-0000-0000-000000000001', 'good');
  assert r.interval_days = 1, 'FALLO: primer Bien debería dar 1 día, dio ' || r.interval_days;
  select * into r from public.review_flashcard('50000000-0000-0000-0000-000000000001', 'good');
  assert r.interval_days = 6, 'FALLO: segundo Bien debería dar 6 días, dio ' || r.interval_days;
  select * into r from public.review_flashcard('50000000-0000-0000-0000-000000000001', 'good');
  assert r.interval_days >= 14, 'FALLO: tercer Bien debería crecer con la facilidad, dio ' || r.interval_days;
  select * into r from public.review_flashcard('50000000-0000-0000-0000-000000000001', 'again');
  assert r.interval_days = 0 and r.next_due < now() + interval '11 minutes', 'FALLO: Otra vez debería volver en 10 min';
end $$;
reset role;
select 'ok  repetición espaciada: 1 → 6 → ×facilidad, Otra vez reinicia';

-- ---------------------------------------------------------------------------
-- 4. Apelaciones ponderadas: 1 + 1 + 2 + 3 = 7 ≥ 5 → en disputa
-- ---------------------------------------------------------------------------
-- los demás responden primero
do $$
declare u uuid;
begin
  foreach u in array array['00000000-0000-0000-0000-0000000000a2', '00000000-0000-0000-0000-0000000000b1', '00000000-0000-0000-0000-0000000000c1']::uuid[] loop
    perform set_config('request.jwt.claim.sub', u::text, false);
    perform public.answer_question('40000000-0000-0000-0000-000000000001', 'C');
  end loop;
end $$;

select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000a1', false);
set role authenticated;
select public.open_appeal('40000000-0000-0000-0000-000000000001',
  'La hormonoterapia concurrente debe mencionarse en la justificación porque la paciente es RH+ y cambia la conducta.',
  '10.1056/NEJMoa1814017', 'C') as appeal_id \gset
reset role;

do $$ begin
  begin
    insert into public.appeals (question_id, question_version, opened_by, argument, doi)
    values ('40000000-0000-0000-0000-000000000001', 1, '00000000-0000-0000-0000-0000000000a2', repeat('x', 50), 'no-es-un-doi');
    raise exception 'FALLO: se aceptó una apelación sin DOI válido';
  exception when check_violation then null;
  end;
end $$;

select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000a2', false);
set role authenticated; select public.support_appeal(:'appeal_id'); reset role;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000b1', false);
set role authenticated; select public.support_appeal(:'appeal_id'); reset role;

do $$
declare a record;
begin
  select * into a from public.appeals limit 1;
  assert a.weight = 4 and a.status = 'open', 'FALLO: con 4 puntos debe seguir abierta (' || a.weight || ', ' || a.status || ')';
end $$;

select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000c1', false);
set role authenticated; select public.support_appeal(:'appeal_id'); reset role;

do $$
declare a record; d boolean; n int;
begin
  select * into a from public.appeals limit 1;
  assert a.weight = 7 and a.status = 'under_dispute', 'FALLO: con 7 puntos debe pasar a disputa (' || a.weight || ', ' || a.status || ')';
  select disputed into d from public.questions where id = '40000000-0000-0000-0000-000000000001';
  assert d, 'FALLO: la pregunta no quedó marcada en disputa';
  select count(*) into n from public.debates;
  assert n = 1, 'FALLO: el dashboard de debates no muestra la pregunta';
end $$;
select 'ok  apelación ponderada pasa a disputa con 5 puntos y aparece en debates';

-- un residente no puede resolver; el validador del bloque sí
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000a2', false);
set role authenticated;
do $$ begin
  begin
    perform public.resolve_appeal((select id from public.appeals limit 1), true, 'x');
    raise exception 'FALLO: un residente resolvió una apelación';
  exception when others then
    if sqlerrm like 'FALLO%' then raise; end if;
  end;
end $$;
reset role;

select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000c1', false);
set role authenticated;
select public.resolve_appeal(:'appeal_id', true, 'Se añade hormonoterapia concurrente al racional');
reset role;

do $$
declare st public.content_status; s record;
begin
  select status into st from public.questions where id = '40000000-0000-0000-0000-000000000001';
  assert st = 'in_review', 'FALLO: la pregunta debía volver a revisión, está en ' || st;
  select * into s from public.user_stats where user_id = '00000000-0000-0000-0000-0000000000a1';
  assert s.impact_score = 10, 'FALLO: el autor de la apelación debía sumar 10 de impacto';
  assert exists (select 1 from public.user_achievements where user_id = s.user_id and code = 'impact_10'), 'FALLO: logro de primera contribución no otorgado';
end $$;
select 'ok  apelación aceptada: pregunta a revisión, +10 impacto, logro otorgado';

-- ---------------------------------------------------------------------------
-- 5. Inmutabilidad de contenido publicado y versión nueva (20261101000200)
-- ---------------------------------------------------------------------------
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000e1', false);
update public.questions set status = 'published' where id = '40000000-0000-0000-0000-000000000001';

-- 5a. Edición directa de una pregunta publicada -> error
do $$
declare
  failed boolean := false;
begin
  begin
    update public.questions
       set rationale = rationale || ' Modificación directa prohibida.'
     where id = '40000000-0000-0000-0000-000000000001';
  exception when others then
    failed := true;
  end;
  assert failed, 'FALLO: la edición directa de una pregunta publicada debió fallar por inmutabilidad';
end $$;

-- 5b. Edición directa de question_options de una pregunta publicada -> error
do $$
declare
  failed boolean := false;
begin
  begin
    update public.question_options
       set explanation = 'Modificación de opción prohibida'
     where question_id = '40000000-0000-0000-0000-000000000001' and letter = 'A';
  exception when others then
    failed := true;
  end;
  assert failed, 'FALLO: la edición de opciones de una pregunta publicada debió fallar por inmutabilidad';
end $$;

-- 5c. Edición directa de un ensayo clínico publicado -> error
do $$
declare
  failed boolean := false;
begin
  begin
    update public.trials
       set key_results = 'Modificación directa de ensayo prohibida'
     where id = '30000000-0000-0000-0000-000000000001';
  exception when others then
    failed := true;
  end;
  assert failed, 'FALLO: la edición directa de un ensayo publicado debió fallar por inmutabilidad';
end $$;

-- 5d. Edición vía versión nueva -> OK
-- (la anterior pasa a superseded, se re-verifica y se publica la nueva)
update public.questions set status = 'superseded' where id = '40000000-0000-0000-0000-000000000001';

insert into public.questions (
  id, scenario_id, kind, tier, competency, difficulty, title, vignette, stem, rationale, status, version
) select
  '40000000-0000-0000-0000-00000000001b', scenario_id, kind, tier, competency, difficulty, title, vignette,
  '¿Cuál es la estrategia adyuvante sistémica recomendada (versión 2)?',
  rationale || ' Hormonoterapia concurrente si RH+.', 'draft_ai', 2
from public.questions where id = '40000000-0000-0000-0000-000000000001';

insert into public.question_options (question_id, letter, body, is_correct, explanation)
select '40000000-0000-0000-0000-00000000001b', letter, body, is_correct, explanation
from public.question_options where question_id = '40000000-0000-0000-0000-000000000001';

insert into public.question_trials (question_id, trial_id)
select '40000000-0000-0000-0000-00000000001b', trial_id
from public.question_trials where question_id = '40000000-0000-0000-0000-000000000001';

insert into public.verification_checks (entity_type, entity_id, version, check_name, passed, severity, checked_at)
values ('questions', '40000000-0000-0000-0000-00000000001b', 2, 'options_count', true, 'block', now());

update public.questions set status = 'published' where id = '40000000-0000-0000-0000-00000000001b';

do $$
declare
  old_st public.content_status;
  new_st public.content_status;
  new_ver int;
begin
  select status into old_st from public.questions where id = '40000000-0000-0000-0000-000000000001';
  assert old_st = 'superseded', 'FALLO: la pregunta anterior debió quedar en superseded, quedó en ' || coalesce(old_st::text, 'null');

  select status, version into new_st, new_ver from public.questions where id = '40000000-0000-0000-0000-00000000001b';
  assert new_st = 'published', 'FALLO: la nueva versión debió quedar en published, quedó en ' || coalesce(new_st::text, 'null');
  assert new_ver = 2, 'FALLO: la nueva versión debió tener version = 2, tiene ' || new_ver;
end $$;

select 'ok  inmutabilidad de publicado: edición directa falla, versión nueva OK';

-- ---------------------------------------------------------------------------
-- 6. Racha con Pase de Guardia
-- ---------------------------------------------------------------------------
update public.user_stats set current_streak = 6, last_active_date = public.study_date() - 1, guard_passes = 0
 where user_id = '00000000-0000-0000-0000-0000000000a2';
select public.touch_streak('00000000-0000-0000-0000-0000000000a2');
update public.user_stats set last_active_date = public.study_date() - 2
 where user_id = '00000000-0000-0000-0000-0000000000a2';
select public.touch_streak('00000000-0000-0000-0000-0000000000a2');
do $$
declare s record;
begin
  select * into s from public.user_stats where user_id = '00000000-0000-0000-0000-0000000000a2';
  assert s.current_streak = 8 and s.guard_passes = 0, 'FALLO: el pase ganado en el día 7 debía salvar la racha (racha ' || s.current_streak || ', pases ' || s.guard_passes || ')';
end $$;
update public.user_stats set last_active_date = public.study_date() - 3 where user_id = '00000000-0000-0000-0000-0000000000a2';
select public.touch_streak('00000000-0000-0000-0000-0000000000a2');
do $$ begin
  assert (select current_streak from public.user_stats where user_id = '00000000-0000-0000-0000-0000000000a2') = 1, 'FALLO: dos días sin estudio y sin pase debían reiniciar la racha';
end $$;
select 'ok  racha: día 7 da Pase de Guardia, el pase cubre un día, sin pase se reinicia';

-- ---------------------------------------------------------------------------
-- 7. Sin sesión no se ve nada
-- ---------------------------------------------------------------------------
select set_config('request.jwt.claim.sub', '', false);
set role anon;
do $$
declare n int;
begin
  begin
    select count(*) into n from public.questions_public;
    raise exception 'FALLO: anon lee preguntas';
  exception when insufficient_privilege then null;
  end;
  select count(*) into n from public.blocks;
  assert n = 0, 'FALLO: anon lee bloques';
end $$;
reset role;
select 'ok  sin sesión no hay acceso';
-- ---------------------------------------------------------------------------
-- 8. Mesa de revisión
-- ---------------------------------------------------------------------------
update public.drugs set status = 'in_review' where generic_name = 'Trastuzumab emtansina';
insert into public.verification_checks (entity_type, entity_id, version, check_name, passed, severity)
values ('drugs', '20000000-0000-0000-0000-000000000001', 1, 'drugs_in_catalog', false, 'warn');
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000e1', false);
set role authenticated;
do $$
declare r record;
begin
  select * into r from public.review_queue where entity_type = 'drugs';
  assert r.label = 'Trastuzumab emtansina' and r.warnings = 1, 'FALLO: la cola no muestra el fármaco con su advertencia';
end $$;
reset role;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000a1', false);
set role authenticated;
do $$ begin
  assert (select count(*) from public.review_queue) = 0, 'FALLO: un residente ve la cola de revisión';
end $$;
reset role;
select 'ok  mesa de revisión: el editor ve la cola con advertencias, el residente no';
-- ---------------------------------------------------------------------------
-- 9. Onboarding: declarar especialista no da permisos
-- ---------------------------------------------------------------------------
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000a2', false);
set role authenticated;
update public.profiles
   set declared_role = 'specialist', years_experience = 8, institution = 'Hospital X',
       interest_block_ids = array(select id from public.blocks where slug in ('mama', 'pulmon')),
       default_tier = 3, onboarding_done = true
 where id = auth.uid();
do $$ begin
  assert (select role from public.profiles where id = auth.uid()) = 'resident', 'FALLO: declarar especialista cambió el rol';
  assert public.appeal_weight(auth.uid(), '40000000-0000-0000-0000-000000000001') = 1, 'FALLO: declarar especialista dio peso 2';
  begin
    update public.profiles set specialist_verified_at = now() where id = auth.uid();
    raise exception 'FALLO: un usuario se autoverificó como especialista';
  exception when others then
    if sqlerrm like 'FALLO%' then raise; end if;
  end;
  begin
    update public.profiles set interest_block_ids = array['99999999-0000-0000-0000-000000000000'::uuid] where id = auth.uid();
    raise exception 'FALLO: se aceptó un bloque de interés inexistente';
  exception when others then
    if sqlerrm like 'FALLO%' then raise; end if;
  end;
end $$;
reset role;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000e1', false);
set role authenticated;
do $$ begin
  assert (select count(*) from public.specialist_verification_queue) = 1, 'FALLO: la cola de verificación no muestra al especialista declarado';
end $$;
update public.profiles set role = 'specialist', specialist_verified_at = now(), specialist_verified_by = auth.uid()
 where id = '00000000-0000-0000-0000-0000000000a2';
reset role;
do $$ begin
  assert public.appeal_weight('00000000-0000-0000-0000-0000000000a2', '40000000-0000-0000-0000-000000000001') = 2, 'FALLO: especialista verificado debía pesar 2';
end $$;
select 'ok  onboarding: declarar especialista no da peso; el editor verifica';

-- ---------------------------------------------------------------------------
-- F3.5: Autopublicación con publication_mode = 'ai_verified' y seguridad de cola ciega
-- ---------------------------------------------------------------------------

-- 1. Autopublicación válida por el sistema
reset role;
select set_config('request.jwt.claim.sub', '', false);

insert into public.questions (id, kind, scenario_id, tier, competency, vignette, stem, rationale, status, publication_mode)
select '40000000-0000-0000-0000-000000000002', 'clinical_case', s.id, 1, 'treatment_selection',
       'Paciente femenina de 50 años con cáncer de mama temprano.',
       'Pregunta para autopublicación por IA', 'Justificación clínica.', 'auto_verified', 'ai_verified'
from public.scenarios s where s.slug = 'her2-temprano';

insert into public.question_options (question_id, letter, body, is_correct, explanation) values
  ('40000000-0000-0000-0000-000000000002', 'A', 'Opción A', true, 'Correcta'),
  ('40000000-0000-0000-0000-000000000002', 'B', 'Opción B', false, 'Falla'),
  ('40000000-0000-0000-0000-000000000002', 'C', 'Opción C', false, 'Falla'),
  ('40000000-0000-0000-0000-000000000002', 'D', 'Opción D', false, 'Falla'),
  ('40000000-0000-0000-0000-000000000002', 'E', 'Opción E', false, 'Falla');

-- Vincular ensayo KATHERINE (publicado y doi_verified = true)
insert into public.question_trials values ('40000000-0000-0000-0000-000000000002', '30000000-0000-0000-0000-000000000001');

insert into public.verification_checks (entity_type, entity_id, version, check_name, passed, severity)
values ('questions', '40000000-0000-0000-0000-000000000002', 1, 'options_count', true, 'block');

-- Autopublicar por el sistema (auth.uid() = null o service_role)
update public.questions
   set status = 'published', publication_mode = 'ai_verified', review_note = 'Aprobado por revisores IA (gemini-3.5-flash / gpt-4o-mini)'
 where id = '40000000-0000-0000-0000-000000000002';

do $$
declare
  v_mode public.publication_mode;
  v_actor_type text;
begin
  select publication_mode into v_mode from public.content_versions where entity_id = '40000000-0000-0000-0000-000000000002' and version = 1;
  assert v_mode = 'ai_verified', 'FALLO: content_versions no registró publication_mode = ai_verified';
  select actor_type into v_actor_type from public.review_events where entity_id = '40000000-0000-0000-0000-000000000002' order by id desc limit 1;
  assert v_actor_type = 'system', 'FALLO: review_events no registró actor_type = system';
end $$;
select 'ok  autopublicación válida por IA registrada con publication_mode y actor_type';

-- 2. Rechazo de autopublicación si falta ensayo o si hay ensayo no publicado
insert into public.trials (id, acronym, title, year, doi, doi_verified, status) values
  ('30000000-0000-0000-0000-000000000002', 'BORRADOR-TRIAL', 'Ensayo no publicado', 2025, '10.1000/borrador', false, 'in_review');

-- Caso 2a: pregunta con solo un ensayo no publicado
insert into public.questions (id, kind, scenario_id, tier, competency, vignette, stem, rationale, status, publication_mode)
select '40000000-0000-0000-0000-000000000003', 'clinical_case', s.id, 1, 'treatment_selection',
       'Viñeta 2a', 'Pregunta con ensayo no publicado', 'Justificación.', 'auto_verified', 'ai_verified'
from public.scenarios s where s.slug = 'her2-temprano';

insert into public.question_options (question_id, letter, body, is_correct, explanation) values
  ('40000000-0000-0000-0000-000000000003', 'A', 'Opción A', true, 'Correcta'),
  ('40000000-0000-0000-0000-000000000003', 'B', 'Opción B', false, 'Falla'),
  ('40000000-0000-0000-0000-000000000003', 'C', 'Opción C', false, 'Falla'),
  ('40000000-0000-0000-0000-000000000003', 'D', 'Opción D', false, 'Falla'),
  ('40000000-0000-0000-0000-000000000003', 'E', 'Opción E', false, 'Falla');

insert into public.question_trials values ('40000000-0000-0000-0000-000000000003', '30000000-0000-0000-0000-000000000002');

insert into public.verification_checks (entity_type, entity_id, version, check_name, passed, severity)
values ('questions', '40000000-0000-0000-0000-000000000003', 1, 'options_count', true, 'block');

do $$ begin
  begin
    update public.questions set status = 'published' where id = '40000000-0000-0000-0000-000000000003';
    raise exception 'FALLO: se autopublicó una pregunta con solo un ensayo no publicado';
  exception when others then
    if sqlerrm like 'FALLO%' then raise; end if;
  end;
end $$;

-- Caso 2b: pregunta con 1 ensayo publicado y 1 ensayo NO publicado (debe fallar con "no puede autopublicarse...")
insert into public.questions (id, kind, scenario_id, tier, competency, vignette, stem, rationale, status, publication_mode)
select '40000000-0000-0000-0000-000000000005', 'clinical_case', s.id, 1, 'treatment_selection',
       'Viñeta 2b', 'Pregunta con 1 publicado y 1 no publicado', 'Justificación.', 'auto_verified', 'ai_verified'
from public.scenarios s where s.slug = 'her2-temprano';

insert into public.question_options (question_id, letter, body, is_correct, explanation) values
  ('40000000-0000-0000-0000-000000000005', 'A', 'Opción A', true, 'Correcta'),
  ('40000000-0000-0000-0000-000000000005', 'B', 'Opción B', false, 'Falla'),
  ('40000000-0000-0000-0000-000000000005', 'C', 'Opción C', false, 'Falla'),
  ('40000000-0000-0000-0000-000000000005', 'D', 'Opción D', false, 'Falla'),
  ('40000000-0000-0000-0000-000000000005', 'E', 'Opción E', false, 'Falla');

insert into public.question_trials values
  ('40000000-0000-0000-0000-000000000005', '30000000-0000-0000-0000-000000000001'), -- KATHERINE (publicado)
  ('40000000-0000-0000-0000-000000000005', '30000000-0000-0000-0000-000000000002'); -- BORRADOR (in_review)

insert into public.verification_checks (entity_type, entity_id, version, check_name, passed, severity)
values ('questions', '40000000-0000-0000-0000-000000000005', 1, 'options_count', true, 'block');

do $$ begin
  begin
    update public.questions set status = 'published' where id = '40000000-0000-0000-0000-000000000005';
    raise exception 'FALLO: se autopublicó una pregunta teniendo un ensayo pendiente';
  exception when others then
    if sqlerrm not like '%no puede autopublicarse%' then raise; end if;
  end;
end $$;

-- Caso 2c: pieza con human_edited_at no puede autopublicarse
update public.questions set status = 'auto_verified', human_edited_at = now() where id = '40000000-0000-0000-0000-000000000002';

insert into public.verification_checks (entity_type, entity_id, version, check_name, passed, severity)
values ('questions', '40000000-0000-0000-0000-000000000002', 2, 'options_count', true, 'block');

do $$ begin
  begin
    update public.questions set status = 'published', publication_mode = 'ai_verified' where id = '40000000-0000-0000-0000-000000000002';
    raise exception 'FALLO: se autopublicó una pieza con human_edited_at';
  exception when others then
    if sqlerrm not like '%edición humana%' then raise; end if;
  end;
end $$;
select 'ok  rechazo estricto de autopublicación si falta ensayo publicado o tiene edición humana';

-- 3. Un residente no ve ai_reviews, la clave ni excepciones no publicadas
insert into public.questions (id, kind, scenario_id, tier, competency, vignette, stem, rationale, status, is_exception, exception_reason)
select '40000000-0000-0000-0000-000000000004', 'clinical_case', s.id, 1, 'treatment_selection',
       'Viñeta excepción', 'Pregunta en excepción de cola ciega', 'Razón.', 'changes_requested', true, 'Discrepancia en 3 ciclos'
from public.scenarios s where s.slug = 'her2-temprano';

insert into public.ai_reviews (entity_type, entity_id, version, reviewer_role, model, selected_letter, matches_key, rubric, critique)
values ('questions', '40000000-0000-0000-0000-000000000004', 1, 'reviewer_a', 'model-a', 'C', false, '{"clarity":3}', 'Opción ambigua');

-- Simular sesión como residente ('00000000-0000-0000-0000-0000000000a1')
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000a1', false);
set role authenticated;

do $$
declare
  n_reviews int;
  n_options int;
  n_exceptions int;
begin
  select count(*) into n_reviews from public.ai_reviews;
  assert n_reviews = 0, 'FALLO: el residente pudo leer ai_reviews (debe dar 0)';

  select count(*) into n_options from public.question_options;
  assert n_options = 0, 'FALLO: el residente pudo leer question_options directa (debe usar question_options_public)';

  select count(*) into n_exceptions from public.questions where is_exception = true;
  assert n_exceptions = 0, 'FALLO: el residente pudo ver preguntas no publicadas marcadas como excepción';
end $$;

reset role;
select set_config('request.jwt.claim.sub', '', false);

-- 4. Ciclo de is_exception: se limpia al aprobar, rechazar o regenerar (changes_requested)
update public.questions set is_exception = true, exception_reason = 'Prueba ciclo' where id = '40000000-0000-0000-0000-000000000004';
update public.questions set status = 'approved' where id = '40000000-0000-0000-0000-000000000004';
do $$ begin
  assert (select is_exception from public.questions where id = '40000000-0000-0000-0000-000000000004') = false,
    'FALLO: is_exception no se limpió al pasar a approved';
end $$;

select 'ok  seguridad: residente no ve ai_reviews ni excepciones; ciclo is_exception probado';

-- 5. Estado superseded: asignable a versiones reemplazadas y excluido de review_queue
insert into public.questions (id, kind, scenario_id, tier, competency, vignette, stem, rationale, status)
select '40000000-0000-0000-0000-000000000099', 'clinical_case', s.id, 1, 'treatment_selection',
       'Caso previo sustituido por regeneración', '¿Pregunta previa?', 'Justificación.', 'superseded'
  from public.scenarios s where s.slug = 'her2-temprano';

do $$
declare n int;
begin
  select count(*) into n from public.review_queue where id = '40000000-0000-0000-0000-000000000099';
  assert n = 0, 'FALLO: una pieza en estado superseded no debe aparecer en review_queue';
end $$;
select 'ok  estado superseded asignable y excluido de review_queue';

-- 6. Rol "Coordinador clínico IA" como revisor y publicador (F3.5 / 20261030000300)
-- 6a. Ensayo y pregunta publicados con cuenta del coordinador IA
insert into public.trials (id, acronym, title, year, doi, doi_verified, status) values
  ('30000000-0000-0000-0000-000000000010', 'APHINITY', 'Adjuvant Pertuzumab and Trastuzumab in Early HER2-Positive Breast Cancer', 2017, '10.1056/nejmoa1703643', true, 'draft_ai');

insert into public.questions (id, kind, scenario_id, tier, competency, vignette, stem, rationale, status)
select '40000000-0000-0000-0000-000000000010', 'clinical_case', s.id, 1, 'treatment_selection',
       'Paciente con ganglios axilares positivos post cirugía.',
       '¿Qué esquema adyuvante con doble bloqueo anti-HER2 tiene evidencia?', 'APHINITY demostró beneficio.', 'draft_ai'
from public.scenarios s where s.slug = 'her2-temprano';

insert into public.question_options (question_id, letter, body, is_correct, explanation) values
  ('40000000-0000-0000-0000-000000000010', 'A', 'Quimioterapia + trastuzumab + pertuzumab', true, 'APHINITY'),
  ('40000000-0000-0000-0000-000000000010', 'B', 'Monoterapia con trastuzumab', false, 'Subóptimo en ganglios positivos'),
  ('40000000-0000-0000-0000-000000000010', 'C', 'T-DM1 adyuvante', false, 'Solo residual post neo'),
  ('40000000-0000-0000-0000-000000000010', 'D', 'Hormonoterapia sola', false, 'HER2+ requiere anti-HER2'),
  ('40000000-0000-0000-0000-000000000010', 'E', 'Observación', false, 'Riesgo alto');

insert into public.question_trials (question_id, trial_id) values
  ('40000000-0000-0000-0000-000000000010', '30000000-0000-0000-0000-000000000010');

insert into public.verification_checks (entity_type, entity_id, version, check_name, passed, severity) values
  ('trials', '30000000-0000-0000-0000-000000000010', 1, 'doi_exists', true, 'block'),
  ('questions', '40000000-0000-0000-0000-000000000010', 1, 'options_count', true, 'block');

-- Publicar como coordinador IA ('00000000-0000-0000-0000-0000000000ea')
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000ea', false);

update public.trials set status = 'published' where id = '30000000-0000-0000-0000-000000000010';
update public.questions set status = 'published' where id = '40000000-0000-0000-0000-000000000010';

do $$
declare
  q_mode public.publication_mode;
  q_actor text;
  v_mode public.publication_mode;
  t_actor text;
  t_vmode public.publication_mode;
begin
  select publication_mode into q_mode from public.questions where id = '40000000-0000-0000-0000-000000000010';
  assert q_mode = 'ai_coordinator', 'FALLO: publication_mode de pregunta por coordinador IA debe ser ai_coordinator (es ' || coalesce(q_mode::text, 'null') || ')';

  select actor_type into q_actor from public.review_events where entity_id = '40000000-0000-0000-0000-000000000010' and to_status = 'published';
  assert q_actor = 'ai_coordinator', 'FALLO: review_events.actor_type debe ser ai_coordinator';

  select publication_mode into v_mode from public.content_versions where entity_id = '40000000-0000-0000-0000-000000000010' and version = 1;
  assert v_mode = 'ai_coordinator', 'FALLO: content_versions.publication_mode debe ser ai_coordinator';

  select actor_type into t_actor from public.review_events where entity_id = '30000000-0000-0000-0000-000000000010' and to_status = 'published';
  assert t_actor = 'ai_coordinator', 'FALLO: ensayo review_events.actor_type debe ser ai_coordinator';

  select publication_mode into t_vmode from public.content_versions where entity_id = '30000000-0000-0000-0000-000000000010' and version = 1;
  assert t_vmode = 'ai_coordinator', 'FALLO: ensayo content_versions.publication_mode debe ser ai_coordinator';
end $$;
select 'ok  publicación por coordinador IA: registrado como ai_coordinator en tabla, versiones y eventos';

-- 6b. Publicación con service_role sin sesión debe fallar
select set_config('request.jwt.claim.sub', '', false);

insert into public.trials (id, acronym, title, year, doi, doi_verified, status) values
  ('30000000-0000-0000-0000-000000000011', 'ALTTO', 'Lapatinib Adjuvant', 2016, '10.1200/jco.2015.62.1797', true, 'draft_ai');

insert into public.verification_checks (entity_type, entity_id, version, check_name, passed, severity)
values ('trials', '30000000-0000-0000-0000-000000000011', 1, 'doi_exists', true, 'block');

do $$ begin
  begin
    update public.trials set status = 'published' where id = '30000000-0000-0000-0000-000000000011';
    raise exception 'FALLO: se permitió publicar un ensayo sin sesión (auth.uid() = null)';
  exception when others then
    if sqlerrm not like '%nunca se autopublican%' then raise; end if;
  end;
end $$;
select 'ok  publicación con service_role sin sesión falla';

-- 6c. Publicación con editor humano queda como 'specialist'
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000e1', false);

update public.trials set status = 'published' where id = '30000000-0000-0000-0000-000000000011';

insert into public.questions (id, kind, scenario_id, tier, competency, vignette, stem, rationale, status)
select '40000000-0000-0000-0000-000000000011', 'clinical_case', s.id, 1, 'treatment_selection',
       'Caso revisado por especialista humano.',
       '¿Pregunta especialista?', 'Razón especialista.', 'draft_ai'
from public.scenarios s where s.slug = 'her2-temprano';

insert into public.question_options (question_id, letter, body, is_correct, explanation) values
  ('40000000-0000-0000-0000-000000000011', 'A', 'Opción 1', true, 'Correcta'),
  ('40000000-0000-0000-0000-000000000011', 'B', 'Opción 2', false, 'No'),
  ('40000000-0000-0000-0000-000000000011', 'C', 'Opción 3', false, 'No'),
  ('40000000-0000-0000-0000-000000000011', 'D', 'Opción 4', false, 'No'),
  ('40000000-0000-0000-0000-000000000011', 'E', 'Opción 5', false, 'No');

insert into public.question_trials (question_id, trial_id) values
  ('40000000-0000-0000-0000-000000000011', '30000000-0000-0000-0000-000000000011');

insert into public.verification_checks (entity_type, entity_id, version, check_name, passed, severity)
values ('questions', '40000000-0000-0000-0000-000000000011', 1, 'options_count', true, 'block');

update public.questions set status = 'published' where id = '40000000-0000-0000-0000-000000000011';

do $$
declare
  q_mode public.publication_mode;
  q_actor text;
  t_actor text;
  t_vmode public.publication_mode;
begin
  select publication_mode into q_mode from public.questions where id = '40000000-0000-0000-0000-000000000011';
  assert q_mode = 'specialist', 'FALLO: publication_mode de editor humano debe ser specialist (es ' || coalesce(q_mode::text, 'null') || ')';

  select actor_type into q_actor from public.review_events where entity_id = '40000000-0000-0000-0000-000000000011' and to_status = 'published';
  assert q_actor = 'user', 'FALLO: review_events.actor_type para editor humano debe ser user';

  select actor_type into t_actor from public.review_events where entity_id = '30000000-0000-0000-0000-000000000011' and to_status = 'published';
  assert t_actor = 'user', 'FALLO: ensayo review_events.actor_type para editor humano debe ser user';

  select publication_mode into t_vmode from public.content_versions where entity_id = '30000000-0000-0000-0000-000000000011' and version = 1;
  assert t_vmode = 'specialist', 'FALLO: ensayo content_versions.publication_mode para editor humano debe ser specialist';
end $$;
select 'ok  publicación por editor humano: registrado como specialist y actor_type user';

-- 7. Trigger de publicación rechaza piezas con checks block fallados en su versión actual
reset role;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000e1', false);
set role authenticated;

-- 7a. Ensayo con check block fallado
insert into public.trials (
  id, acronym, title, year, phase, n, population, design, primary_endpoint,
  hr, ci_low, ci_high, ci_level, p_value, citation, doi, doi_verified, status, version
) values (
  '30000000-0000-0000-0000-000000000088', 'BLOCK-TEST-TRIAL', 'Trial con check block',
  2024, 'III', 500, 'Población', 'Diseño', 'DFS',
  0.75, 0.60, 0.90, 95, '< 0.05', 'Lancet 2024', '10.1016/block-test-trial', true, 'auto_verified', 1
);

insert into public.verification_checks (entity_type, entity_id, version, check_name, passed, severity)
values ('trials', '30000000-0000-0000-0000-000000000088', 1, 'numbers_match_abstract', false, 'block');

do $$
declare
  failed boolean := false;
begin
  begin
    update public.trials set status = 'published' where id = '30000000-0000-0000-0000-000000000088';
  exception when others then
    if sqlerrm ilike '%controles de verificación bloqueantes fallidos%' then
      failed := true;
    else
      raise;
    end if;
  end;
  assert failed, 'FALLO: publicar un ensayo con check block fallado debió lanzar excepción';
end $$;

-- 7b. Pregunta con check block fallado
insert into public.questions (
  id, scenario_id, kind, tier, competency, difficulty, title, vignette, stem, rationale, status, version
)
select
  '40000000-0000-0000-0000-000000000088', s.id, 'clinical_case', 1, 'treatment_selection', 1,
  'Caso con check block', 'Viñeta', 'Pregunta', 'Justificación', 'auto_verified', 1
from public.scenarios s where s.slug = 'her2-temprano';

insert into public.question_options (question_id, letter, body, is_correct, explanation) values
  ('40000000-0000-0000-0000-000000000088', 'A', 'Op A', true, 'Just A'),
  ('40000000-0000-0000-0000-000000000088', 'B', 'Op B', false, 'Just B'),
  ('40000000-0000-0000-0000-000000000088', 'C', 'Op C', false, 'Just C'),
  ('40000000-0000-0000-0000-000000000088', 'D', 'Op D', false, 'Just D'),
  ('40000000-0000-0000-0000-000000000088', 'E', 'Op E', false, 'Just E');

insert into public.question_trials (question_id, trial_id) values
  ('40000000-0000-0000-0000-000000000088', '30000000-0000-0000-0000-000000000011');

insert into public.verification_checks (entity_type, entity_id, version, check_name, passed, severity)
values ('questions', '40000000-0000-0000-0000-000000000088', 1, 'near_duplicate', false, 'block');

do $$
declare
  failed boolean := false;
begin
  begin
    update public.questions set status = 'published' where id = '40000000-0000-0000-0000-000000000088';
  exception when others then
    if sqlerrm ilike '%controles de verificación bloqueantes fallidos%' then
      failed := true;
    else
      raise;
    end if;
  end;
  assert failed, 'FALLO: publicar una pregunta con check block fallado debió lanzar excepción';
end $$;

-- 7c. Si el check fallado es solo 'warn', sí permite publicar
update public.verification_checks
   set severity = 'warn'
 where entity_type = 'trials' and entity_id = '30000000-0000-0000-0000-000000000088';

update public.trials set status = 'published' where id = '30000000-0000-0000-0000-000000000088';

do $$
declare
  t_status public.content_status;
begin
  select status into t_status from public.trials where id = '30000000-0000-0000-0000-000000000088';
  assert t_status = 'published', 'FALLO: ensayo con solo checks warn debió publicarse con éxito';
end $$;

reset role;
select 'ok  trigger de publicación rechaza piezas con checks block fallados en su versión actual';

-- 7d. Gate v2: fila vieja fallida + fila nueva aprobada en trials -> publica
reset role;
select set_config('request.jwt.claim.sub', '00000000-0000-0000-0000-0000000000e1', false);
set role authenticated;

insert into public.trials (
  id, acronym, title, year, phase, n, population, design, primary_endpoint,
  hr, ci_low, ci_high, ci_level, p_value, citation, doi, doi_verified, status, version
) values (
  '30000000-0000-0000-0000-000000000089', 'GATE-TEST-OLD-FAIL', 'Gate Test Old Fail',
  2024, 'III', 300, 'Población', 'Diseño', 'PFS',
  0.70, 0.55, 0.88, 95, '< 0.01', 'NEJM 2024', '10.1056/gate-test-old-fail', true, 'auto_verified', 1
);

insert into public.verification_checks (entity_type, entity_id, version, check_name, passed, severity, checked_at)
values
  ('trials', '30000000-0000-0000-0000-000000000089', 1, 'numbers_match_abstract', false, 'block', now() - interval '2 hours'),
  ('trials', '30000000-0000-0000-0000-000000000089', 1, 'numbers_match_abstract', true, 'block', now() - interval '1 hour');

update public.trials set status = 'published' where id = '30000000-0000-0000-0000-000000000089';

do $$
declare
  st public.content_status;
begin
  select status into st from public.trials where id = '30000000-0000-0000-0000-000000000089';
  assert st = 'published', 'FALLO: trial con fila vieja fallida y fila nueva aprobada debió publicarse';
end $$;

-- 7e. Gate v2: fila vieja aprobada + fila nueva fallida en trials -> bloquea
insert into public.trials (
  id, acronym, title, year, phase, n, population, design, primary_endpoint,
  hr, ci_low, ci_high, ci_level, p_value, citation, doi, doi_verified, status, version
) values (
  '30000000-0000-0000-0000-00000000008a', 'GATE-TEST-NEW-FAIL', 'Gate Test New Fail',
  2024, 'III', 300, 'Población', 'Diseño', 'PFS',
  0.70, 0.55, 0.88, 95, '< 0.01', 'NEJM 2024', '10.1056/gate-test-new-fail', true, 'auto_verified', 1
);

insert into public.verification_checks (entity_type, entity_id, version, check_name, passed, severity, checked_at)
values
  ('trials', '30000000-0000-0000-0000-00000000008a', 1, 'numbers_match_abstract', true, 'block', now() - interval '2 hours'),
  ('trials', '30000000-0000-0000-0000-00000000008a', 1, 'numbers_match_abstract', false, 'block', now() - interval '1 hour');

do $$
declare
  failed boolean := false;
begin
  begin
    update public.trials set status = 'published' where id = '30000000-0000-0000-0000-00000000008a';
  exception when others then
    if sqlerrm ilike '%controles de verificación bloqueantes fallidos%' then
      failed := true;
    else
      raise;
    end if;
  end;
  assert failed, 'FALLO: trial con fila nueva fallida debió bloquear la publicación';
end $$;

-- 7f. Gate v2: sin checks registrados en trials -> bloquea
insert into public.trials (
  id, acronym, title, year, phase, n, population, design, primary_endpoint,
  hr, ci_low, ci_high, ci_level, p_value, citation, doi, doi_verified, status, version
) values (
  '30000000-0000-0000-0000-00000000008b', 'GATE-TEST-NO-CHECKS', 'Gate Test No Checks',
  2024, 'III', 300, 'Población', 'Diseño', 'PFS',
  0.70, 0.55, 0.88, 95, '< 0.01', 'NEJM 2024', '10.1056/gate-test-no-checks', true, 'auto_verified', 1
);

do $$
declare
  failed boolean := false;
begin
  begin
    update public.trials set status = 'published' where id = '30000000-0000-0000-0000-00000000008b';
  exception when others then
    if sqlerrm ilike '%no tiene controles de verificación registrados en su versión actual%' then
      failed := true;
    else
      raise;
    end if;
  end;
  assert failed, 'FALLO: trial sin checks debió bloquear con mensaje específico';
end $$;

-- 7g. Gate v2: mismo comportamiento en questions
-- 7g1: pregunta con fila vieja fallida + fila nueva aprobada -> publica
insert into public.questions (
  id, scenario_id, kind, tier, competency, difficulty, title, vignette, stem, rationale, status, version
)
select
  '40000000-0000-0000-0000-000000000089', s.id, 'clinical_case', 1, 'treatment_selection', 1,
  'Caso vieja fallida nueva aprobada', 'Viñeta', 'Pregunta', 'Justificación', 'auto_verified', 1
from public.scenarios s where s.slug = 'her2-temprano';

insert into public.question_options (question_id, letter, body, is_correct, explanation) values
  ('40000000-0000-0000-0000-000000000089', 'A', 'Op A', true, 'Just A'),
  ('40000000-0000-0000-0000-000000000089', 'B', 'Op B', false, 'Just B'),
  ('40000000-0000-0000-0000-000000000089', 'C', 'Op C', false, 'Just C'),
  ('40000000-0000-0000-0000-000000000089', 'D', 'Op D', false, 'Just D'),
  ('40000000-0000-0000-0000-000000000089', 'E', 'Op E', false, 'Just E');

insert into public.question_trials (question_id, trial_id) values
  ('40000000-0000-0000-0000-000000000089', '30000000-0000-0000-0000-000000000011');

insert into public.verification_checks (entity_type, entity_id, version, check_name, passed, severity, checked_at)
values
  ('questions', '40000000-0000-0000-0000-000000000089', 1, 'near_duplicate', false, 'block', now() - interval '2 hours'),
  ('questions', '40000000-0000-0000-0000-000000000089', 1, 'near_duplicate', true, 'block', now() - interval '1 hour');

update public.questions set status = 'published' where id = '40000000-0000-0000-0000-000000000089';

do $$
declare
  st public.content_status;
begin
  select status into st from public.questions where id = '40000000-0000-0000-0000-000000000089';
  assert st = 'published', 'FALLO: pregunta con fila vieja fallida y nueva aprobada debió publicarse';
end $$;

-- 7g2: pregunta con fila vieja aprobada + fila nueva fallida -> bloquea
insert into public.questions (
  id, scenario_id, kind, tier, competency, difficulty, title, vignette, stem, rationale, status, version
)
select
  '40000000-0000-0000-0000-00000000008a', s.id, 'clinical_case', 1, 'treatment_selection', 1,
  'Caso vieja aprobada nueva fallida', 'Viñeta', 'Pregunta', 'Justificación', 'auto_verified', 1
from public.scenarios s where s.slug = 'her2-temprano';

insert into public.question_options (question_id, letter, body, is_correct, explanation) values
  ('40000000-0000-0000-0000-00000000008a', 'A', 'Op A', true, 'Just A'),
  ('40000000-0000-0000-0000-00000000008a', 'B', 'Op B', false, 'Just B'),
  ('40000000-0000-0000-0000-00000000008a', 'C', 'Op C', false, 'Just C'),
  ('40000000-0000-0000-0000-00000000008a', 'D', 'Op D', false, 'Just D'),
  ('40000000-0000-0000-0000-00000000008a', 'E', 'Op E', false, 'Just E');

insert into public.question_trials (question_id, trial_id) values
  ('40000000-0000-0000-0000-00000000008a', '30000000-0000-0000-0000-000000000011');

insert into public.verification_checks (entity_type, entity_id, version, check_name, passed, severity, checked_at)
values
  ('questions', '40000000-0000-0000-0000-00000000008a', 1, 'near_duplicate', true, 'block', now() - interval '2 hours'),
  ('questions', '40000000-0000-0000-0000-00000000008a', 1, 'near_duplicate', false, 'block', now() - interval '1 hour');

do $$
declare
  failed boolean := false;
begin
  begin
    update public.questions set status = 'published' where id = '40000000-0000-0000-0000-00000000008a';
  exception when others then
    if sqlerrm ilike '%controles de verificación bloqueantes fallidos%' then
      failed := true;
    else
      raise;
    end if;
  end;
  assert failed, 'FALLO: pregunta con fila nueva fallida debió bloquear la publicación';
end $$;

-- 7g3: pregunta sin checks -> bloquea
insert into public.questions (
  id, scenario_id, kind, tier, competency, difficulty, title, vignette, stem, rationale, status, version
)
select
  '40000000-0000-0000-0000-00000000008b', s.id, 'clinical_case', 1, 'treatment_selection', 1,
  'Caso sin checks', 'Viñeta', 'Pregunta', 'Justificación', 'auto_verified', 1
from public.scenarios s where s.slug = 'her2-temprano';

insert into public.question_options (question_id, letter, body, is_correct, explanation) values
  ('40000000-0000-0000-0000-00000000008b', 'A', 'Op A', true, 'Just A'),
  ('40000000-0000-0000-0000-00000000008b', 'B', 'Op B', false, 'Just B'),
  ('40000000-0000-0000-0000-00000000008b', 'C', 'Op C', false, 'Just C'),
  ('40000000-0000-0000-0000-00000000008b', 'D', 'Op D', false, 'Just D'),
  ('40000000-0000-0000-0000-00000000008b', 'E', 'Op E', false, 'Just E');

insert into public.question_trials (question_id, trial_id) values
  ('40000000-0000-0000-0000-00000000008b', '30000000-0000-0000-0000-000000000011');

do $$
declare
  failed boolean := false;
begin
  begin
    update public.questions set status = 'published' where id = '40000000-0000-0000-0000-00000000008b';
  exception when others then
    if sqlerrm ilike '%no tiene controles de verificación registrados en su versión actual%' then
      failed := true;
    else
      raise;
    end if;
  end;
  assert failed, 'FALLO: pregunta sin checks debió bloquear con mensaje específico';
end $$;

reset role;
select 'ok  gate v2: evalúa solo el check más reciente por checked_at y exige al menos un check';

-- 8. Clave estable de importación (source_key) única por escenario en questions y global en trials
reset role;

-- 8a. Ensayos con mismo source_key son rechazados por unicidad
do $$
declare
  failed boolean := false;
begin
  insert into public.trials (
    id, acronym, title, year, doi, status, source_key
  ) values (
    '30000000-0000-0000-0000-000000000077', 'SK-TRIAL-1', 'Trial 1', 2024,
    '10.1016/sk-trial-1', 'draft_ai', 'her2-temprano/test#1'
  );

  begin
    insert into public.trials (
      id, acronym, title, year, doi, status, source_key
    ) values (
      '30000000-0000-0000-0000-000000000078', 'SK-TRIAL-2', 'Trial 2', 2024,
      '10.1016/sk-trial-2', 'draft_ai', 'her2-temprano/test#1'
    );
  exception when unique_violation then
    failed := true;
  end;
  assert failed, 'FALLO: dos ensayos con el mismo source_key debieron violar constraint de unicidad';
end $$;

-- 8b. Preguntas con mismo source_key en el mismo escenario son rechazadas
do $$
declare
  failed boolean := false;
  v_scenario_id uuid;
begin
  select id into v_scenario_id from public.scenarios where slug = 'her2-temprano';

  insert into public.questions (
    id, scenario_id, kind, tier, competency, vignette, stem, rationale, status, source_key
  ) values (
    '40000000-0000-0000-0000-000000000077', v_scenario_id, 'clinical_case', 1,
    'treatment_selection', 'Viñeta 1', 'Stem 1', 'Rat 1', 'draft_ai', 'her2-temprano/test#1'
  );

  begin
    insert into public.questions (
      id, scenario_id, kind, tier, competency, vignette, stem, rationale, status, source_key
    ) values (
      '40000000-0000-0000-0000-000000000078', v_scenario_id, 'clinical_case', 1,
      'treatment_selection', 'Viñeta 2', 'Stem 2', 'Rat 2', 'draft_ai', 'her2-temprano/test#1'
    );
  exception when unique_violation then
    failed := true;
  end;
  assert failed, 'FALLO: dos preguntas en el mismo escenario con igual source_key debieron fallar';
end $$;

-- 8c. Preguntas en diferentes escenarios sí pueden compartir source_key
do $$
declare
  v_sc2 uuid;
begin
  select id into v_sc2 from public.scenarios where slug <> 'her2-temprano' limit 1;

  insert into public.questions (
    id, scenario_id, kind, tier, competency, vignette, stem, rationale, status, source_key
  ) values (
    '40000000-0000-0000-0000-000000000079', v_sc2, 'clinical_case', 1,
    'treatment_selection', 'Viñeta Diff', 'Stem Diff', 'Rat Diff', 'draft_ai', 'her2-temprano/test#1'
  );
end $$;

select 'ok  source_key único por escenario en questions y único global en trials';

-- 9. Subtipos moleculares de mama
do $$
declare
  v_rh_early text;
  v_rh_meta text;
  v_her2_early text;
  v_count_subtypes int;
  v_qp_has_subtypes boolean;
begin
  -- 9a. Escenarios renombrados
  select name into v_rh_early from public.scenarios where slug = 'rh-adyuvante';
  assert v_rh_early = 'RH+/HER2− temprano', 'FALLO: rh-adyuvante no fue renombrado a RH+/HER2− temprano';

  select name into v_rh_meta from public.scenarios where slug = 'rh-metastasico';
  assert v_rh_meta = 'RH+/HER2− metastásico', 'FALLO: rh-metastasico no fue renombrado a RH+/HER2− metastásico';

  -- 9b. Subtipos en her2-temprano
  select array_to_string(molecular_subtypes, ',') into v_her2_early
  from public.scenarios where slug = 'her2-temprano';
  assert v_her2_early = 'luminal_b_her2pos,her2_enriquecido', 'FALLO: subtipos de her2-temprano incorrectos';

  -- 9c. scenario_molecular_subtypes poblado
  select count(*) into v_count_subtypes from public.scenario_molecular_subtypes;
  assert v_count_subtypes >= 10, 'FALLO: scenario_molecular_subtypes debió tener al menos 10 relaciones';

  -- 9d. questions_public expone molecular_subtypes
  select exists (
    select 1 from information_schema.columns
    where table_name = 'questions_public' and column_name = 'molecular_subtypes'
  ) into v_qp_has_subtypes;
  assert v_qp_has_subtypes, 'FALLO: questions_public no expone molecular_subtypes';

  -- 9e. Trigger de validación de subtipos por escenario
  -- Caso inválido: subtipo ajeno al escenario (triple_negativo en her2-temprano)
  begin
    insert into public.questions (id, kind, scenario_id, tier, competency, vignette, stem, rationale, status, molecular_subtypes)
    select '40000000-0000-0000-0000-000000000095', 'clinical_case', s.id, 1, 'treatment_selection',
           'Viñeta test trigger', 'Stem trigger', 'Rationale', 'draft_ai', ARRAY['triple_negativo'::public.molecular_subtype]
    from public.scenarios s where s.slug = 'her2-temprano';
    raise exception 'FALLO: debió rechazar subtipo ajeno al escenario';
  exception when others then
    if sqlerrm like 'FALLO%' then raise; end if;
  end;

  -- Caso válido: subtipo permitido en her2-temprano (luminal_b_her2pos)
  insert into public.questions (id, kind, scenario_id, tier, competency, vignette, stem, rationale, status, molecular_subtypes)
  select '40000000-0000-0000-0000-000000000095', 'clinical_case', s.id, 1, 'treatment_selection',
         'Viñeta test trigger', 'Stem trigger', 'Rationale', 'draft_ai', ARRAY['luminal_b_her2pos'::public.molecular_subtype]
  from public.scenarios s where s.slug = 'her2-temprano';
  delete from public.questions where id = '40000000-0000-0000-0000-000000000095';
end $$;

select 'ok  subtipos moleculares de mama: enum, escenarios, junction, vista publica y trigger';

-- 10. Modelo de dos entornos: restricción questions_active_tier_check (tier IN (1, 3))
do $$
declare
  v_sc_id uuid;
begin
  select id into v_sc_id from public.scenarios where slug = 'her2-temprano';

  -- 10a. Intento de insertar pieza activa con tier = 2 debe fallar por constraint
  begin
    insert into public.questions (id, kind, scenario_id, tier, competency, vignette, stem, rationale, status)
    values ('40000000-0000-0000-0000-0000000000a6', 'clinical_case', v_sc_id, 2, 'treatment_selection',
            'Viñeta tier 2', 'Stem', 'Rationale', 'draft_ai');
    raise exception 'FALLO: debió rechazar tier = 2 en pieza activa';
  exception when check_violation then
    null;
  end;

  -- 10b. Piezas con tier = 1 y tier = 3 son aceptadas
  insert into public.questions (id, kind, scenario_id, tier, competency, vignette, stem, rationale, status)
  values ('40000000-0000-0000-0000-0000000000a7', 'clinical_case', v_sc_id, 1, 'treatment_selection',
          'Viñeta tier 1', 'Stem', 'Rationale', 'draft_ai');

  insert into public.questions (id, kind, scenario_id, tier, competency, vignette, stem, rationale, status)
  values ('40000000-0000-0000-0000-0000000000a8', 'clinical_case', v_sc_id, 3, 'treatment_selection',
          'Viñeta tier 3', 'Stem', 'Rationale', 'draft_ai');

  -- 10c. Pieza superseded puede conservar tier = 2 por trazabilidad histórica inmutable
  insert into public.questions (id, kind, scenario_id, tier, competency, vignette, stem, rationale, status)
  values ('40000000-0000-0000-0000-0000000000a9', 'clinical_case', v_sc_id, 2, 'treatment_selection',
          'Viñeta histórica', 'Stem', 'Rationale', 'superseded');

  delete from public.questions where id in (
    '40000000-0000-0000-0000-0000000000a7',
    '40000000-0000-0000-0000-0000000000a8',
    '40000000-0000-0000-0000-0000000000a9'
  );
end $$;

select 'ok  modelo de dos entornos: restricción questions_active_tier_check';

-- Limpieza de fixtures de prueba (regla 2: toda prueba purga sus fixtures al terminar)
update public.questions set status = 'draft_ai' where id::text like '40000000-%';
update public.trials set status = 'draft_ai' where id::text like '30000000-%';
delete from public.verification_checks where entity_id::text like '40000000-%' or entity_id::text like '30000000-%';
delete from public.review_events where entity_id::text like '40000000-%' or entity_id::text like '30000000-%';
delete from public.content_versions where entity_id::text like '40000000-%' or entity_id::text like '30000000-%';
delete from public.ai_reviews where entity_id::text like '40000000-%';
delete from public.question_trials where question_id::text like '40000000-%' or trial_id::text like '30000000-%';
delete from public.question_options where question_id::text like '40000000-%';
delete from public.questions where id::text like '40000000-%';
delete from public.trials where id::text like '30000000-%' or acronym in ('INVALID-CI', 'CI-TRIAL-90');
delete from public.flashcards where id::text like '50000000-%';
delete from public.drugs where id::text like '20000000-%' or generic_name = 'Inventado';
delete from public.drug_families where id::text like '10000000-%';

select set_config('request.jwt.claim.sub', '', false);

select 'TODAS LAS PRUEBAS PASARON';
