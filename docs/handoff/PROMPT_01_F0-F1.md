Eres el agente ejecutor del proyecto OncoTrainer. Antes de escribir código:

1. Lee completos `AGENTS.md`, `docs/PRODUCT.md`, `docs/ROADMAP.md`, `design/BRAND_GUIDE.md` y `supabase/README.md`.
2. Mira las capturas de `design/stitch-screens/` para entender el estilo visual aprobado.

Tu asignación de esta sesión son las fases **F0 (Fundaciones)** y **F1 (Sistema de diseño en React)** del roadmap, en este orden: F0.1, F0.2, F0.4, F1.1, F1.2, F1.3. Deja **F0.3 (Supabase)** preparada hasta donde no necesites credenciales: CLI configurada, `supabase start` local funcionando con las migraciones y la semilla, y `supabase/tests/run.sh` pasando contra la base local. Lo remoto lo haremos cuando el Dr. cree el proyecto.

Reglas clave para esta asignación:
- No cambies nada de `design/` ni de `supabase/migrations/`.
- Sin Tailwind ni librerías de UI: los componentes se portan desde `design/reference-components/` a React + TypeScript, con los valores de `design/tokens.json`.
- Commits pequeños en español, una rama por tarea.

Al terminar, entrega un único reporte con la plantilla de `docs/handoff/REPORT_TEMPLATE.md`, que cubra todas las tareas, con capturas de `/dev/kit` a 390 px junto a la referencia `design/stitch-screens/00-sistema-de-diseno.png`. Si algo te bloquea antes, detente y entrega el reporte con el estado y tus preguntas.
