-- OncoTrainer · 0014 · Estado 'superseded' en content_status
-- Separa las piezas sustituidas por una regeneración del sistema frente a las rechazadas por criterio clínico del revisor.

alter type public.content_status add value if not exists 'superseded';

comment on type public.content_status is
  'draft_ai: borrador inicial; auto_verified: validado por pipeline; in_review: cola editorial; changes_requested: devuelto con observaciones; approved: aprobado; published: público en app; rejected: rechazado por criterio del revisor; superseded: sustituido por una regeneración o versión posterior; archived: retirado de la app.';
