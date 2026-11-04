# Revertir publicaciones indebidas · cambio de nomenclatura (2026-11-04)

Los veredictos de nomenclatura incluyeron como `edit_and_approve` 18 piezas que el coordinador había
rechazado o enviado a regenerar. Ninguna debe estar publicada.

Rechazadas por el coordinador (deben volver a `rejected`):
204c7a3d 494c8209 53599cfc 54aa9c09 577aca9e 90972abb acd5964b b0f99be2 c1781a5e

Enviadas a regenerar (deben volver a `changes_requested`, conservando su review_note original):
900e7a41 9030a20a bdf226d4 fc91bca6

Rechazadas o enviadas a regenerar en veredictos anteriores (verificar estado previo y restaurarlo):
37d04e66 4e289f62 b77f98df efbb779a f0ffc989

La nueva versión creada para cada una (version + 1) debe quedar en el mismo estado que la original
tenía antes del 2026-11-04, con review_events que lo registre.
