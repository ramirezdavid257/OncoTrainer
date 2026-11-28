Sistema de diseño de OncoTrainer: una app móvil para residentes y especialistas de oncología médica. El tono es el de una revista médica revisada por pares con la utilidad de una herramienta clínica: sobrio, académico, preciso. Nada en la interfaz debe parecer hecho por IA.

## Principios

- **Funcionalismo clínico.** Cada elemento sirve para decidir o aprender. Nomenclatura científica, parámetros estadísticos (HR, IC 95%, p) y algoritmos de decisión tienen prioridad visual sobre cualquier adorno.
- **Cero ruido decorativo.** Sin degradados, sin glassmorphism, sin sombras en tarjetas, sin morado, sin emoji, sin ilustraciones de cerebros, robots o destellos.
- **Superficies por línea, no por profundidad.** Blanco puro (`surface-white`) separado por bordes de 1px (`surface-border`). La única sombra del sistema es `shadow-modal`, solo para modales sobre `scrim`.
- **Esquinas casi rectas.** Toda esquina usa `radius-micro` (2px). Nunca píldoras, cápsulas ni radios grandes, tampoco en toggles ni insignias.

## Contenido y tono

- Español profesional, entre pares: «Cambiar a Trastuzumab Emtansina (T-DM1)», no «¡Genial, acertaste!».
- Se habla de tú en instrucciones y feedback: «Completaste todos los escenarios asignados».
- Fármacos por su nombre genérico con mayúscula inicial; siglas establecidas sin expandir (HR, IC, pCR, iDFS, ADC, iTKI).
- Dosis y estadística siempre completas: «3.6 mg/kg IV q3w × 14 ciclos», «HR 0.50 (IC 95%: 0.39–0.64)», «p < 0.001».
- Separador de miles con punto (1.486 pacientes, 1.450 pts) y decimal con punto en cifras clínicas, como en la literatura.
- Las microetiquetas van en mayúsculas con `label`: JUSTIFICACIÓN CLÍNICA, FASE III, BRAZO EXPERIMENTAL.
- El feedback dice qué es correcto y por qué fallan las demás opciones, con el ensayo que lo respalda. Nunca un veredicto sin evidencia.

## Color

- Texto principal en `ink-primary` sobre `surface-white` o `surface-subtle`. Texto secundario y metadatos en `ink-secondary`.
- `ink-muted` solo en microetiquetas que repiten información visible en otra parte y en placeholders: da 3.4:1 sobre blanco y no alcanza 4.5:1.
- `brand` (azul petróleo) marca lo accionable y lo seleccionado: botón primario, enlace, pestaña activa, opción seleccionada, nodo nuevo del algoritmo. Texto blanco encima.
- Los niveles de recursos y los estados clínicos usan una sola escala de tres colores, siempre con su tinte de fondo y siempre con texto que los nombra:
  - `tier-1` sobre `tier-1-tint`: Tier 1 óptimo, respuesta correcta, éxito.
  - `tier-2` sobre `tier-2-tint`: Tier 2 intermedio, en revisión, advertencia. Da 3.9:1; úsalo en negrita.
  - `tier-3` sobre `tier-3-tint`: Tier 3 restringido, incorrecta, contraindicación, alerta.
- Los bordes de esos estados usan las variantes translúcidas: `-line` (30%) en insignias y banners, `-edge` (40%) en toasts y botones de calificación.
- `accent-amber` es exclusivo de la gamificación (racha, XP, logros). Nunca para advertencias clínicas, que son `tier-2`. Como texto da 2.8:1: solo en cifras en negrita junto a un ícono.
- Verde y rojo nunca distinguen nada por sí solos: cada estado lleva palabra o ícono.

## Tipografía

- `sans` (Inter) para todo el texto de lectura; `mono` (JetBrains Mono) para microetiquetas, nombres de ensayos, DOI y códigos; `data` (IBM Plex Sans) para cifras clínicas.
- Escala: `h1` 28px para el título de pantalla, `h2` 22px para secciones y casos, `h3` 19px dentro de tarjetas, `body` 17px para viñetas y narrativa, `option` 15px en opciones y botones, `small` 13px en feedback, `caption` 12px en metadatos.
- Todo valor numérico (HR, IC, p, dosis, estadios, puntos) lleva cifras tabulares (`font-variant-numeric: tabular-nums`, clase `ot-tnum`).
- Alinea el texto a la izquierda. Nunca justificado: genera ríos de espacio en móvil.
- Limita los párrafos de viñetas clínicas a unos 65 caracteres por línea.

## Espaciado y maquetación

- Ritmo de 8pt con subrejilla de 4pt: `space-1` 4px, `space-2` 8px, `space-3` 12px, `space-4` 16px, `space-6` 24px, `space-10` 40px.
- Móvil primero: margen lateral `space-4`, contenido de hasta 480px centrado en pantallas grandes.
- Tarjetas con padding `space-4`; opciones y celdas con `space-3`; entre secciones `space-10`.
- En tableta, la pantalla de caso se divide: viñeta clínica a la izquierda (60%) y opciones con feedback a la derecha (40%).
- El botón primario de avance va fijo al pie, a todo el ancho, sobre la barra de pestañas.

## Bordes, estados e interacción

- Tarjeta, celda, campo y opción: `surface-white` con 1px `surface-border`.
- Selección activa: 2px `brand`. Correcta: 2px `tier-1` sobre `tier-1-tint`. Incorrecta: 2px `tier-3` sobre `tier-3-tint`, texto tachado.
- Hover: fondo `surface-subtle` en controles; borde `brand-edge` en opciones.
- Foco de teclado: contorno sólido de 2px en `brand` con 2px de separación, en todo control interactivo (8.7:1 sobre blanco).
- Sin animaciones decorativas; solo transiciones de color de 150 ms.

## Iconografía

- Íconos de línea de 24×24 con trazo de 1.8 (2 en estado activo), extremos cuadrados y uniones en ángulo, copiados de la exportación de Stitch y disponibles como `OncoTrainerDS.Icon`.
- Íconos en `ink-secondary` en reposo y `brand` en estado activo.
- Nada de emoji ni ilustraciones. Los mecanismos de acción de los fármacos se dibujan con esquemas de línea del mismo trazo, no con imágenes.
- No hay logotipo todavía: el nombre se compone en `sans`, peso 600.

## Excepciones y adaptaciones aprobadas (F1.4 · Pasada de UX, Dr. David Ramírez)

1. **Opciones de respuesta estilo burbuja (referencia Antigravity):**
   - Tarjetas de opción con relleno sutil `surface-card-subtle`, borde de 1px `surface-border`, radio redondeado de 16px (`radius-bubble`), padding 20–24px, sin sombra marcada y texto con interlineado 1.5.
   - Letra de opción (A–E) en un círculo a la izquierda.
   - Toda la tarjeta es interactiva con altura mínima de 48px y foco visible por teclado de 2px.
   - Al seleccionar: borde de 2px en `brand`.
   - El mismo lenguaje (radio 16px y relleno sutil) se aplica a las tarjetas de flashcards y a las tarjetas del selector de práctica. Cifras clínicas siempre con `tabular-nums`.

2. **Tema azul oscuro:**
   - Paleta sobria basada en fondo `#1E2030`, superficie `#2A2C3B`, borde `#3A3D4F`, texto principal `#D4D6E0` y secundario `#9A9DB0`.
   - Contrastes WCAG AA/AAA verificados y testeados automáticamente: acento `#6B93F0` (5.41:1 sobre canvas, 4.64:1 sobre superficie), correcto/Tier 1 `#66BB6A` (6.81:1 sobre canvas, 5.84:1 sobre superficie), ámbar/Tier 2 `#FFA726` (8.28:1 sobre canvas, 7.10:1 sobre superficie), incorrecto/Tier 3 `#F06A5E` (5.31:1 sobre canvas, 4.55:1 sobre superficie).
   - Conmutador de tema ('claro' | 'oscuro' | 'sistema') en la barra superior y en Perfil, con persistencia.
   - **Regla estricta:** los algoritmos clínicos y las exportaciones PNG se mantienen SIEMPRE en fondo blanco puro `#FFFFFF`, independientemente del tema de la interfaz.

3. **Feedback animado y sonoro:**
   - Acierto: la opción se tiñe de verde con animación suave de escala (<400ms) y check dibujado; tono ascendente corto (Web Audio API) y vibración háptica leve.
   - Fallo: la opción se tiñe de rojo con sacudida horizontal breve (~300ms), la correcta se resalta en verde; tono grave corto y vibración háptica; feedback discreto en flashcards al calificar.
   - Accesibilidad: `@media (prefers-reduced-motion: reduce)` suprime sacudidas y escalas, manteniendo solo transiciones de color.
   - Todo estado conserva ícono y texto explícito («Correcta», «Incorrecta»); nunca depende únicamente del color. Botón de silencio accesible en la vista de caso y en Perfil.

4. **Diseño responsivo para tableta y escritorio:**
   - Puntos de quiebre: móvil `<768px`, tableta `768–1199px`, escritorio `≥1200px`.
   - En tableta y escritorio, la navegación inferior pasa a ser barra lateral (sidebar) izquierda fija, y el contenido aprovecha el ancho completo.
   - Columna de lectura para textos largos (viñeta clínica, narrativa) limitada a un máximo ergonómico de ~720px.
   - Pantalla de caso clínico en tableta y escritorio: división en 2 columnas (viñeta, datos y pregunta a la izquierda; opciones y feedback a la derecha).
   - Flashcards, selector de práctica y mesa de revisión: cuadrículas de 2 a 3 columnas.

5. **Relieve táctil sobrio, paleta sonora y gamificación clínica (Aprobado Dr. David Ramírez):**
   - **Botones y tarjetas interactivas con relieve sólido:** borde inferior de `3px` con tokens profundos (`brand-dark`, `surface-border-deep`, `tier-1-dark`, `tier-2-dark`, `tier-3-dark`, `accent-amber-dark`) y hundimiento físico de `2px` al presionar (`:active`), sin degradados ni sombras difusas. Suprimido bajo `prefers-reduced-motion: reduce`.
   - **Paleta sonora Web Audio ampliada:** además de acierto, error y volteo, incorpora clic táctil corto (~25ms), tono discreto de XP/hito y cierre de sesión, siempre gobernados por el conmutador global de sonido.
   - **Gamificación académica en `/inicio`:** tira semanal L–D de constancia, contador de Pase de Guardia, progreso hacia hitos reales del esquema y resumen de debilidades usando exclusivamente los colores institucionales (`brand`, `accent-amber`, `tier-1`), sin emojis ni estética infantil.

6. **Identidad emocional de marca (`#05102E` + `#3F9091`) y superficies tonales sin recuadros (Aprobado Dr. David Ramírez):**
   - **Logotipo oficial `<OncoLogo />`:** isotipo circular abierto con núcleo teal clínico (`accent-teal-bright`) y tipografía geométrica en trazo uniforme.
   - **Separación por contraste tonal y aire, no por cajas repetitivas:** se eliminan bordes de 1px en contenedores externos y tarjetas secundarias; las superficies se distinguen mediante rellenos suaves (`surface-subtle`, `accent-teal-tint`) con radios fluidos (`radius-card` 18px, `radius-control` 12px, `radius-pill` 999px).
   - **Foco Hero en `/inicio`:** una única tarjeta protagonista en azul marino profundo del logotipo (`hero-navy`) con CTA teal (`accent-teal-bright`) y anillo de progreso inspirado en el isotipo.
   - **Tipografía humana:** títulos en `sans` (Inter) con tracking ajustado (`-0.025em`) y encabezados de sección en caso normal o título en `accent-teal`, reservando `mono` exclusivamente para códigos técnicos y métricas tabulares (`ot-tnum`).

## Componentes

Todos los componentes viven en `window.OncoTrainerDS` y leen sus valores de los tokens. Las piezas centrales del producto son `AnswerOption` y `FeedbackPanel` para los casos, `TrialCard` para la evidencia, `AlgorithmNode` con `BranchLabel` y `AlgorithmConnector` para los algoritmos, `Flashcard` para el repaso y `TierBadge` en todo escenario. La gamificación usa `StreakPill`, `XpPill` y `LevelBadge`; la navegación, `TabBar`.

Las guías de uso de cada componente parafrasean la hoja de componentes exportada desde Stitch.

## No sincronizado

- Los archivos de fuente: Inter, IBM Plex Sans y JetBrains Mono se cargan desde Google Fonts.
- Las pantallas completas (caso clínico, feedback, capítulo de la Ruta, ficha del fármaco) quedan como referencia de composición; aquí están sus piezas, no las pantallas.
