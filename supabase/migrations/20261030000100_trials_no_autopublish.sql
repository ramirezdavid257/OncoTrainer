-- OncoTrainer · 0013 · Restricción estricta de publicación de ensayos clínicos
-- Regla clínica: Los ensayos clínicos nunca se autopublican; requieren firma explícita de editor humano (auth.uid() no nulo) y DOI verificado.

create or replace function public.trials_publish_gate()
returns trigger
language plpgsql
as $$
begin
  if new.status = 'published' then
    -- 1. Requiere sesión humana de editor/admin (rechaza updates automáticos anónimos o por service role sin usuario)
    if auth.uid() is null then
      raise exception 'Los ensayos clínicos nunca se autopublican: requieren aprobación humana en la mesa editorial';
    end if;

    -- 2. Requiere verificación de DOI
    if not new.doi_verified then
      raise exception 'El ensayo % no puede publicarse: el DOI % no está verificado', new.acronym, new.doi;
    end if;
  end if;

  return new;
end;
$$;
