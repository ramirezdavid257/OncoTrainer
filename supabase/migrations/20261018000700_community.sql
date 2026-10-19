-- OncoTrainer · 0007 · Comunidad: comentarios por pregunta y apelaciones ponderadas.
--
-- Peso de cada voto: residente 1 · especialista 2 · validador del bloque 3.
-- Con 5 puntos la apelación pasa a under_dispute, la pregunta se marca en disputa
-- y aparece en el dashboard de debates. La resuelve un validador o el editor.

create table public.question_comments (
  id           uuid primary key default gen_random_uuid(),
  question_id  uuid not null references public.questions (id) on delete cascade,
  user_id      uuid not null references public.profiles (id) on delete cascade,
  parent_id    uuid references public.question_comments (id) on delete cascade,
  body         text not null check (length(body) between 1 and 4000),
  doi          text check (doi is null or doi ~* '^10\.\d{4,9}/\S+$'),
  highlighted  boolean not null default false,   -- destacado por un validador (+2 impacto)
  hidden       boolean not null default false,   -- moderado
  created_at   timestamptz not null default now(),
  updated_at   timestamptz not null default now()
);
create index question_comments_q_idx on public.question_comments (question_id, created_at);
create trigger question_comments_touch before update on public.question_comments
  for each row execute function public.touch_updated_at();

-- Solo se comenta una pregunta que ya respondiste (evita spoilers y ruido)
create or replace function public.comments_require_attempt()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if not exists (select 1 from public.question_attempts where user_id = new.user_id and question_id = new.question_id)
     and not public.is_reviewer() then
    raise exception 'Responde la pregunta antes de comentarla';
  end if;
  return new;
end;
$$;
create trigger question_comments_require_attempt before insert on public.question_comments
  for each row execute function public.comments_require_attempt();

create or replace function public.comments_highlight_impact()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  if new.highlighted and not old.highlighted and new.doi is not null then
    perform public.add_impact(new.user_id, 2);
  end if;
  return null;
end;
$$;
create trigger question_comments_highlight after update of highlighted on public.question_comments
  for each row execute function public.comments_highlight_impact();

-- ---------------------------------------------------------------------------
-- Apelaciones
-- ---------------------------------------------------------------------------

create table public.appeals (
  id                uuid primary key default gen_random_uuid(),
  question_id       uuid not null references public.questions (id) on delete cascade,
  question_version  integer not null,
  opened_by         uuid not null references public.profiles (id) on delete cascade,
  proposed_letter   char(1) check (proposed_letter in ('A', 'B', 'C', 'D', 'E')),
  argument          text not null check (length(argument) >= 40),
  doi               text not null check (doi ~* '^10\.\d{4,9}/\S+$'),   -- DOI obligatorio
  weight            integer not null default 0,
  status            text not null default 'open' check (status in ('open', 'under_dispute', 'upheld', 'rejected')),
  resolution        text,
  resolved_by       uuid references public.profiles (id),
  resolved_at       timestamptz,
  created_at        timestamptz not null default now()
);
create index appeals_question_idx on public.appeals (question_id, status);
create index appeals_status_idx on public.appeals (status, weight desc);
create unique index appeals_one_open_per_user on public.appeals (question_id, opened_by) where status in ('open', 'under_dispute');

create table public.appeal_supports (
  appeal_id   uuid not null references public.appeals (id) on delete cascade,
  user_id     uuid not null references public.profiles (id) on delete cascade,
  weight      smallint not null,
  doi         text check (doi is null or doi ~* '^10\.\d{4,9}/\S+$'),
  note        text,
  created_at  timestamptz not null default now(),
  primary key (appeal_id, user_id)
);

create table public.validator_blocks (
  user_id   uuid not null references public.profiles (id) on delete cascade,
  block_id  uuid not null references public.blocks (id) on delete cascade,
  primary key (user_id, block_id)
);

-- Peso de un usuario para una pregunta concreta
create or replace function public.appeal_weight(p_user uuid, p_question uuid)
returns smallint
language sql
stable
security definer
set search_path = public
as $$
  select case
    when exists (
      select 1 from public.validator_blocks vb
        join public.pathologies pa on pa.block_id = vb.block_id
        join public.scenarios s on s.pathology_id = pa.id
        join public.questions q on q.scenario_id = s.id
       where vb.user_id = p_user and q.id = p_question
    ) then 3
    when (select role from public.profiles where id = p_user) in ('specialist', 'validator', 'editor', 'admin') then 2
    else 1
  end::smallint;
$$;

-- Abrir apelación: el que la abre cuenta como primer voto
create or replace function public.open_appeal(p_question_id uuid, p_argument text, p_doi text, p_proposed_letter char(1) default null)
returns uuid
language plpgsql
security definer
set search_path = public
as $$
declare
  v_id uuid;
  v_version integer;
begin
  if auth.uid() is null then
    raise exception 'Requiere sesión';
  end if;
  if not exists (select 1 from public.question_attempts where user_id = auth.uid() and question_id = p_question_id) then
    raise exception 'Responde la pregunta antes de apelarla';
  end if;

  select version into v_version from public.questions where id = p_question_id and status = 'published';
  if v_version is null then
    raise exception 'Pregunta no disponible';
  end if;

  insert into public.appeals (question_id, question_version, opened_by, proposed_letter, argument, doi)
  values (p_question_id, v_version, auth.uid(), upper(p_proposed_letter), p_argument, p_doi)
  returning id into v_id;

  insert into public.appeal_supports (appeal_id, user_id, weight, doi)
  values (v_id, auth.uid(), public.appeal_weight(auth.uid(), p_question_id), p_doi);

  return v_id;
end;
$$;

-- Apoyar una apelación abierta
create or replace function public.support_appeal(p_appeal_id uuid, p_note text default null, p_doi text default null)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  a public.appeals;
begin
  if auth.uid() is null then
    raise exception 'Requiere sesión';
  end if;
  select * into a from public.appeals where id = p_appeal_id and status in ('open', 'under_dispute');
  if not found then
    raise exception 'Apelación no disponible';
  end if;
  if not exists (select 1 from public.question_attempts where user_id = auth.uid() and question_id = a.question_id) then
    raise exception 'Responde la pregunta antes de apoyar la apelación';
  end if;

  insert into public.appeal_supports (appeal_id, user_id, weight, doi, note)
  values (p_appeal_id, auth.uid(), public.appeal_weight(auth.uid(), a.question_id), p_doi, p_note)
  on conflict (appeal_id, user_id) do nothing;

  return (select weight from public.appeals where id = p_appeal_id);
end;
$$;

-- Suma de pesos y paso a disputa con 5 puntos
create or replace function public.appeal_recount()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  total integer;
  qid uuid;
begin
  select coalesce(sum(weight), 0) into total from public.appeal_supports where appeal_id = new.appeal_id;

  update public.appeals
     set weight = total,
         status = case when status = 'open' and total >= 5 then 'under_dispute' else status end
   where id = new.appeal_id
  returning question_id into qid;

  if total >= 5 then
    update public.questions set disputed = true where id = qid and not disputed;
  end if;
  return null;
end;
$$;
create trigger appeal_supports_recount after insert on public.appeal_supports
  for each row execute function public.appeal_recount();

-- Resolución por validador del bloque o editor
create or replace function public.resolve_appeal(p_appeal_id uuid, p_upheld boolean, p_resolution text)
returns void
language plpgsql
security definer
set search_path = public
as $$
declare
  a public.appeals;
begin
  select * into a from public.appeals where id = p_appeal_id for update;
  if not found or a.status not in ('open', 'under_dispute') then
    raise exception 'Apelación no disponible';
  end if;
  if not (public.is_editor() or public.appeal_weight(auth.uid(), a.question_id) = 3) then
    raise exception 'Solo el validador del bloque o un editor resuelve apelaciones';
  end if;

  update public.appeals
     set status = case when p_upheld then 'upheld' else 'rejected' end,
         resolution = p_resolution, resolved_by = auth.uid(), resolved_at = now()
   where id = p_appeal_id;

  if p_upheld then
    -- La pregunta vuelve a revisión para corregir el racional; el autor gana impacto
    update public.questions
       set status = 'in_review', review_note = 'Apelación aceptada: ' || p_resolution
     where id = a.question_id;
    perform public.add_impact(a.opened_by, 10);
    perform public.award_xp(a.opened_by, 50, 'appeal_upheld', 'appeals', a.id);
  end if;

  if not exists (select 1 from public.appeals where question_id = a.question_id and status in ('open', 'under_dispute')) then
    update public.questions set disputed = false where id = a.question_id;
  end if;
end;
$$;

-- Dashboard de debates: preguntas en disputa con su apelación más fuerte
create view public.debates
with (security_invoker = true) as
select distinct on (q.id)
  q.id as question_id,
  q.title,
  q.scenario_id,
  a.id as appeal_id,
  a.weight,
  a.proposed_letter,
  a.created_at as opened_at,
  (select count(*) from public.question_comments c where c.question_id = q.id and not c.hidden) as comments
from public.questions q
join public.appeals a on a.question_id = q.id and a.status = 'under_dispute'
where q.status = 'published'
order by q.id, a.weight desc;
