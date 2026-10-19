
# AlgorithmConnector

Conector vertical de 1px con punta de flecha entre dos nodos del algoritmo.

- `length` ajusta el alto de la línea (por defecto 20px).


# AlgorithmNode

Nodo de un algoritmo de decisión clínica: `start` (punto de partida), `decision` (rombo) y `outcome` (conducta).

- Los algoritmos se guardan como datos y se dibujan con estos nodos, `BranchLabel` y `AlgorithmConnector`; nunca como imágenes.
- `isNew` resalta en `brand` el nodo que aporta el capítulo actual de la Ruta; `newLabel` dice por qué (p. ej. «Estándar 2019»).
- `reference` nombra el ensayo que respalda la conducta.
- Fondo blanco y bordes de 1px: los algoritmos deben leerse bien impresos.


# AnswerOption

Opción de respuesta A–E de una pregunta de selección simple, en cuatro estados.

- `default` y `selected` son interactivos (botón con `aria-pressed`); `correct` e `incorrect` son de solo lectura tras responder.
- `incorrect` tacha el texto; la opción correcta siempre se muestra junto a la elegida.
- El estado nunca depende solo del color: la etiqueta (Seleccionada, Correcta, Incorrecta) lo nombra.
- El consumidor aporta `letter`, el texto (`children`) y `onClick`.


# BranchLabel

Etiqueta de una rama que sale de un nodo de decisión.

- `yes` (verde) marca la rama que lleva a la conducta resaltada; `no` es neutra.
- El texto siempre dice la condición, no solo SÍ o NO.


# Button

Botón de acción con cuatro variantes: `primary`, `secondary`, `text` y `destructive`.

- Usa **una sola** acción `primary` por pantalla: la que avanza el flujo (Confirmar respuesta, Continuar al caso).
- `secondary` (contorno `brand`) para acciones alternativas: ver ficha, abrir algoritmo.
- `text` para acciones de baja prioridad: posponer, ver más.
- `destructive` solo para contraindicaciones o acciones que descartan trabajo.
- `disabled` muestra el estado bloqueado (módulo no desbloqueado).
- `block` lo extiende a todo el ancho; en móvil el botón primario fijo inferior siempre es `block`.

El consumidor aporta el texto (`children`) y `onClick`. Esquinas `radius-micro`, sin sombra.


# CaseStepper

Pasos numerados de los casos de una sesión o de los capítulos de una Ruta.

- Los pasos hasta `current` van en `brand`; los pendientes, en `surface-subtle`.


# DrugChip

Chip tocable que abre la ficha del fármaco en un panel lateral.

- `name` es el nombre genérico; `family` la etiqueta corta de familia o diana.
- `emphasis` resalta la familia en `brand-light` cuando el fármaco es protagonista del capítulo o caso.
- Va en capítulos de la Ruta, en el feedback de casos y en indicaciones de otras fichas.


# EmptyState

Estado vacío de una lista: ícono, título, explicación y una acción secundaria.

- Siempre ofrece un siguiente paso; nunca deja la pantalla sin salida.


# FeedbackPanel

Panel que aparece tras responder: veredicto, justificación, por qué fallan las otras opciones y evidencia.

- `correct` cambia el banner entre verde (`tier-1`) y rojo (`tier-3`); `xp` suma los puntos ganados.
- `others` explica cada distractor: es obligatorio en todo caso publicado.
- `evidence` enlaza ensayos y guías; `onReport` muestra «Reportar errata», que abre una apelación.


# FilterChip

Chip de filtro de selección múltiple: bloque, Tier o competencia.

- `selected` lo rellena en `brand` y fija `aria-pressed`.


# Flashcard

Tarjeta de repaso con repetición espaciada: anverso (pregunta) y reverso (respuesta y calificación).

- El anverso muestra categoría, número de tarjeta y la pregunta; `onFlip` la voltea.
- El reverso muestra la respuesta, un detalle breve y los cuatro botones SM-2: Otra vez, Difícil, Bien, Fácil.
- `intervals` muestra el próximo repaso que produce cada botón; `onRate` recibe `again`, `hard`, `good` o `easy`.


# IconButton

Botón cuadrado con ícono de línea, con o sin texto corto.

- Para acciones secundarias de una tarjeta: guardar caso, discutir, información.
- Sin `children`, el `label` es obligatorio: se usa como `aria-label`.
- Íconos disponibles: `bookmark`, `share`, `info`, `search`, `external`, `doc`, `check`, `clock`, `alert`, `bolt`, `home`, `book`, `clipboard`, `flask`, `user`.


# LevelBadge

Nivel académico del usuario con su código corto.

- `code` es el año de residencia o el rol (R1, R3, ESP); `level` el nivel del Academic Impact Score.
- Niveles: Colaborador Clínico, Autor Destacado, Par Revisor, Validador de Bloque.


# ProgressBar

Barra de progreso de una Ruta de aprendizaje o de un bloque.

- `value` en porcentaje; `marks` muestra hitos bajo la barra y resalta el actual.
- Relleno `brand` sobre `surface-subtle`, sin animación decorativa.


# SearchField

Campo de búsqueda con ícono de lupa.

- Se usa en Farmacología y en los filtros de casos.
- El borde pasa a `brand` con el foco.


# Select

Lista desplegable nativa con flecha propia.

- Para elegir guía de referencia, Tier por defecto o idioma.


# StatusChip

Estado de validación de una pieza de contenido: Aprobado, En revisión, En disputa.

- Se usa en la mesa de revisión y en las preguntas apeladas por la comunidad.
- El ícono lleva el color del estado; el chip es neutro para no competir con las insignias de tier.


# StreakPill

Contador de racha diaria de estudio.

- Usa el acento `accent-amber`, reservado para gamificación: nunca para advertencias clínicas.
- `accent-amber` sobre `accent-amber-tint` da 2.8:1; el ícono y la cifra en negrita sostienen la lectura.


# TabBar

Barra de navegación inferior fija con las cinco pestañas: Inicio, Aprender, Practicar, Fármacos y Perfil.

- `active` marca la pestaña con color `brand` y una línea superior de 2px.
- `onChange` recibe la clave: `inicio`, `aprender`, `practicar`, `farmacos`, `perfil`.
- Siempre visible en móvil; en tableta pasa a barra lateral con los mismos íconos.


# TierBadge

Insignia del nivel de recursos del escenario: Tier 1 óptimo, Tier 2 intermedio, Tier 3 restringido.

- Aparece en la cabecera de cada caso clínico y en cada nodo de algoritmo con variante de recursos.
- El color nunca va solo: el texto siempre nombra el tier.
- `tier-2` sobre `tier-2-tint` da 3.9:1; por eso la insignia va siempre en negrita.


# Toast

Notificación breve: `success` para confirmaciones y `alert` para alertas clínicas.

- `alert` usa rol `alert`; `success` usa rol `status`.
- Una acción como máximo (`actionLabel`): Deshacer, Ver ajuste.


# Toggle

Interruptor de encendido y apagado con etiqueta y pista.

- Rol `switch` con `aria-checked`; `onChange` recibe el nuevo valor.
- Esquinas `radius-micro`, nunca la píldora redonda habitual.


# TrialCard

Ficha resumida de un ensayo clínico: nombre, año, diseño, brazos, objetivo primario, estadística y DOI.

- Es la pieza central de cada capítulo de la Ruta y del feedback de los casos.
- El HR se muestra en `tier-1` y con cifras tabulares; el consumidor aporta los textos ya formateados.
- `doi` se enlaza a doi.org; nunca se muestra un ensayo sin DOI verificado.


# XpPill

Puntos de experiencia acumulados.

- `points` llega ya formateado con separador de miles (1.450).
- Acompaña a la racha en Inicio y en el resumen tras cada sesión.

