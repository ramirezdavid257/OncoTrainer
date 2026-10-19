# OncoTrainer · Base de datos (Supabase)

Esquema completo de OncoTrainer: grafo de conocimiento, contenido de aprendizaje, fábrica de contenido con revisión, actividad del estudiante, comunidad y gamificación. Probado sobre PostgreSQL 16 con las pruebas de `tests/`.

## Migraciones

| Archivo | Qué crea |
| --- | --- |
| `0100_foundations` | Tipos (`user_role`, `content_status`, `competency`), `profiles` creado al registrarse, utilidades `is_editor()` / `is_reviewer()` |
| `0200_content_workflow` | Fuentes autorizadas, trabajos de generación, verificaciones automáticas, bitácora de revisión, versiones publicadas y los triggers comunes del flujo |
| `0300_taxonomy_and_graph` | Bloques → patologías → escenarios; familias, fármacos, disponibilidad por Tier, efectos adversos, toxicidades con grados CTCAE, esquemas, ensayos y algoritmos (nodos + aristas) |
| `0400_learning_content` | Capítulos de la Ruta, preguntas con 5 opciones, flashcards, casos reales de la comunidad y la regla de publicación de preguntas |
| `0500_learner_activity` | Respuestas, progreso en la Ruta, repetición espaciada SM-2, vistas de debilidades por competencia |
| `0600_gamification` | XP, rachas con Pase de Guardia, logros, Academic Impact Score y niveles |
| `0700_community` | Comentarios con DOI, apelaciones ponderadas (1/2/3 puntos, disputa con 5) y su resolución |
| `0800_security` | Row Level Security en todas las tablas, vistas para estudiantes sin la respuesta y permisos de funciones |
| `0900_review_queue` | Cola única de la mesa de revisión y resumen del pipeline |

`seed.sql` crea los 10 bloques y la estructura del piloto de mama (3 patologías, 6 escenarios) en estado `in_review`, más tres fuentes candidatas sin autorizar.

## Cómo funciona el flujo de contenido

Toda pieza (pregunta, capítulo, flashcard, fármaco, ensayo, nodo…) recorre los mismos estados:

`draft_ai → auto_verified → in_review → approved → published`, con salidas a `changes_requested` y `rejected`.

- **La IA escribe con la clave `service_role`** y deja las piezas en `draft_ai`, registrando el `generation_job`.
- **El verificador automático** escribe en `verification_checks` (DOI existe, cifras coinciden con el abstract, una correcta y cuatro distractores, sin duplicados) y mueve a `auto_verified` lo que pasa.
- **La mesa de revisión** lee `review_queue`. Cada cambio de estado queda en `review_events` con quién, cuándo y la nota.
- **Al publicar** se guarda una foto completa en `content_versions`, con opciones y evidencia. Editar algo publicado crea la versión siguiente; las respuestas guardan la versión que vio el usuario.
- **Reglas que la base hace cumplir:** un ensayo no se publica sin `doi_verified`; una pregunta no se publica sin 5 opciones, exactamente 1 correcta, todas explicadas y al menos un ensayo publicado.
- **La tabla de Tiers** (`drug_tier_availability`) la llenas tú. Es la que deben respetar los prompts.

## Seguridad

- Los estudiantes solo ven contenido publicado. Leen preguntas y opciones por `questions_public` y `question_options_public`, que no traen la respuesta ni la justificación.
- La calificación ocurre en el servidor (`answer_question`). La justificación se pide con `get_question_feedback` y solo responde si ya contestaste.
- XP, rachas, logros e impacto solo cambian por funciones del servidor. Un usuario no puede darse puntos ni cambiarse el rol.
- `questions_public`, `question_options_public` y `public_profiles` son vistas con permisos del propietario a propósito: filtran columnas sensibles. El linter de Supabase las marcará como *security definer view*; es intencional.

## Funciones que llama la app

| Función | Uso |
| --- | --- |
| `answer_question(question_id, letter, mode, session_id, time_ms)` | Califica, guarda el intento, da XP y devuelve la letra correcta |
| `get_question_feedback(question_id)` | Justificación, opciones explicadas y ensayos, tras responder |
| `complete_chapter(chapter_id)` | Marca un capítulo de la Ruta como completado (+30 XP) |
| `review_flashcard(flashcard_id, rating)` | SM-2: `again`, `hard`, `good`, `easy` |
| `open_appeal(question_id, argument, doi, letter)` | Abre una apelación (DOI obligatorio) |
| `support_appeal(appeal_id, note, doi)` | Apoya una apelación con el peso del usuario |
| `resolve_appeal(appeal_id, upheld, resolution)` | Solo validador del bloque o editor |

## Instalar en Supabase

Con la CLI de Supabase, desde la carpeta del proyecto:

```bash
supabase link --project-ref <tu-proyecto>
supabase db push
psql "$SUPABASE_DB_URL" -f supabase/seed.sql
```

Sin la CLI: pega cada archivo de `migrations/` en el editor SQL del panel, en orden, y luego `seed.sql`.

Después de iniciar sesión por primera vez con Google, conviértete en editor desde el editor SQL:

```sql
update public.profiles set role = 'editor'
where id = (select id from auth.users where email = 'tu-correo@gmail.com');
```

## Pruebas

`tests/run.sh` crea una base limpia, aplica todo y ejecuta `tests/behavior.sql`: reglas de publicación, bitácora y versiones, que un residente no vea respuestas ni borradores, calificación y XP, SM-2, apelaciones ponderadas, rachas con Pase de Guardia, acceso sin sesión y la mesa de revisión. `tests/supabase_stub.sql` imita los esquemas de Supabase solo para estas pruebas; no se instala en el proyecto.
