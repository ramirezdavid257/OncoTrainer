-- 20261029000100_trials_ci_level.sql
-- Nivel del intervalo de confianza primario del ensayo (ej. 90 para PERSEPHONE, por defecto 95)

alter table public.trials
  add column ci_level smallint not null default 95 check (ci_level between 80 and 99);

comment on column public.trials.ci_level is 'Nivel del intervalo de confianza primario (porcentaje entero entre 80 y 99, por defecto 95)';
