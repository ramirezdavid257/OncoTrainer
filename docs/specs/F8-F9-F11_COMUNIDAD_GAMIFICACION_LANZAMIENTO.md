# Especificación · F8 Comunidad, F9 Gamificación y perfil, F11 Calidad y lanzamiento

Autor: coordinador clínico IA · 2026-10-31 · Estado: APROBADA para ejecución
Backend existente (no rehacer): question_comments, appeals, appeal_supports, validator_blocks, appeal_weight(),
open_appeal(), support_appeal(), appeal_recount(), resolve_appeal(), vista debates; xp_events, user_stats,
touch_streak(), award_xp(), achievements, user_achievements, evaluate_achievements(), add_impact(),
academic_level(), vista public_profiles. Tabla provisional appeals_intent (se migra, ver F8.2).

## F8 · Comunidad

### Flujo de apelación (decisión del Dr. Ramírez: el coordinador IA revisa; el Dr. apela)
1. Quien respondió una pregunta publicada puede abrir una apelación con argumento (mín. 200 caracteres), DOI
   obligatorio y letra propuesta opcional (open_appeal). Peso: residente 1, especialista 2, validador del bloque 3.
2. Otros usuarios que ya respondieron pueden apoyarla (support_appeal), con nota y DOI opcionales.
3. Con ≥5 puntos (o si la abre un editor, como el Dr. Ramírez): status under_dispute; la pregunta muestra
   "En disputa" y deja de dar XP hasta resolverse.
4. Revisión del coordinador: `pipeline export-appeals --status under_dispute` genera
   docs/review/apelaciones/<fecha>-apelaciones.md con la pregunta, el argumento, los DOI aportados con su abstract
   (Crossref/PubMed) y los controles de la pieza. El coordinador emite un veredicto con acciones nuevas:
   - uphold_appeal: la apelación procede → resolve_appeal(upheld = true), la pregunta pasa a changes_requested con
     el argumento como instrucción de corrección (o edit_and_approve con el texto corregido), +50 XP y Impact a
     quienes apelaron (ya implementado en resolve_appeal).
   - reject_appeal: no procede → resolve_appeal(upheld = false) con una respuesta argumentada y sus DOI, visible
     para quienes apelaron.
   Ambas quedan con actor ai_coordinator.
5. Escalamiento humano: si quien apeló es editor o especialista y no está de acuerdo con el rechazo, puede
   "Escalar a validador humano" (una vez por apelación). Queda en una cola del panel /admin → Apelaciones escaladas
   y solo la resuelve un usuario humano con rol editor o validador del bloque. Nunca la resuelve el coordinador.
6. Toda apelación muestra su historial: argumento, apoyos con peso, respuesta del coordinador y, si hubo,
   resolución humana.

### Tareas
- F8.1 Comentarios por pregunta (solo tras responder), DOI opcional, comentarios de impacto destacados.
- F8.2 Apelar y apoyar: reemplaza el stub appeals_intent por open_appeal (migra las intenciones existentes como
  borradores visibles solo para su autor). Peso visible ("Tu voto vale 2").
- F8.3 Debates en Inicio (vista debates): apelaciones en disputa con su peso acumulado.
- F8.4 Comandos export-appeals y acciones uphold_appeal / reject_appeal en veredicto.schema.json y apply-verdict,
  con pruebas (incluido: el coordinador no puede resolver una apelación escalada).
- F8.5 Enviar caso real: formulario con viñeta, conducta tomada, desenlace, perfil de recursos del hospital (Tier)
  y casilla obligatoria de declaración de anonimización (sin nombres, fechas exactas, número de historia ni
  imágenes con datos). Entra como borrador (origin community) y pasa por verify y por el coordinador. Al publicarse,
  el desenlace real se desbloquea tras responder. +40 XP al autor.

## F9 · Gamificación y perfil
- F9.1 Inicio: continuar (último capítulo o caso), repasos de hoy (flashcards pendientes), debilidades
  (my_weaknesses: competencias y escenarios con menor acierto, con botón "Reforzar" que abre una sesión de
  10 casos de esa debilidad), debates activos, racha con Pase de Guardia (1 cada 7 días, máximo 2), XP y nivel.
- F9.2 Avisos de logros: Toast sobrio al ganar XP, subir de nivel u obtener un logro. Sin confeti ni animaciones
  llamativas (sistema de diseño: sobrio, académico).
- F9.3 Perfil: progreso por bloque y escenario, mapa de calor por competencia, logros, Academic Impact Score y
  nivel (Colaborador Clínico, Autor Destacado, Par Revisor, Validador de Bloque), enlaces ORCID, ResearchGate,
  LinkedIn y X, ajustes (nuevas flashcards por día, notificaciones).
- F9.4 Perfil público y tarjeta OpenGraph (public_profiles): solo lo que el usuario marca como público.
- F9.5 Certificado PDF: horas de estudio, capítulos, casos, nivel e Impact Score, con código de verificación y
  página pública de verificación. Fondo blanco, tipografía del sistema de diseño.
- XP (ya en base de datos): caso correcto 15, incorrecto 3, pregunta de control 5, capítulo 30, flashcard 2,
  apelación aceptada 50, caso real publicado 40. Una pregunta en disputa no da XP hasta resolverse.

## F11 · Calidad y lanzamiento
- F11.1 Accesibilidad: auditoría axe sin errores críticos; navegación por teclado completa; contraste AA.
- F11.2 Rendimiento: Lighthouse móvil ≥90 en rendimiento y accesibilidad; división de código por pestaña.
- F11.3 PWA: instalable; sin conexión para capítulos, flashcards y casos ya descargados (responder sin conexión
  se encola y se sincroniza al volver; el feedback requiere conexión porque viene del servidor).
- F11.4 Capacitor: builds Android e iOS SOLO para prueba interna (Google Internal Testing y TestFlight).
  Prohibido enviar a tiendas sin autorización escrita de los superiores del Dr. Ramírez.
- F11.5 E2E (Playwright): onboarding, capítulo con preguntas de control, caso con feedback, flashcards, apelación
  con veredicto, revisión y publicación, perfil y certificado.
- F11.6 Modo demostración: cuenta demo con progreso realista (capítulos completados, racha, logros, una apelación
  resuelta) sobre contenido PUBLICADO real; se reinicia con un comando.
- F11.7 Migración a Supabase remoto (proyecto ya creado por el Dr. Ramírez):
  1. supabase link y db push de todas las migraciones; ejecutar las pruebas de base de datos contra una rama o
     proyecto de prueba ANTES de producción.
  2. Contenido: no se copia la base local. Se publica en remoto con el pipeline desde los inbox y los veredictos
     (import por source_key + apply-verdict), para que la trazabilidad quede en remoto.
  3. Cuenta del coordinador IA en remoto (credenciales solo en el entorno local del agente).
  4. Google OAuth con las URL de redirección del dominio de producción.
  5. Revisión de RLS en remoto con un usuario residente de prueba: no puede leer is_correct, rationale ni
     explanation antes de answer_question(); no puede escribir contenido.
  6. Hosting de la web/PWA (sugerencia: Vercel, como OncoApp) con variables de entorno de producción.
  7. Copia de seguridad diaria de la base remota.

## Orden sugerido de ejecución
F5 + F6.2 → F7 → F8 → F9 → F11.1–F11.5 → F11.7 → F11.6 (la demo se arma al final, sobre contenido remoto publicado).
