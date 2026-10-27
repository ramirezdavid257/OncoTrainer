# Pipeline de contenido

La IA genera, el sistema verifica, el Dr. Ramírez aprueba. Nada clínico llega a la app sin pasar por los tres.

```
fuentes autorizadas + tabla de Tiers + grafo publicado
                  │
          pipeline gen  ──►  draft_ai
                  │
         pipeline verify ──►  auto_verified  ──►  mesa de revisión ──► published
                  │                 (falla)            │
                  └──► regenerar (máx. 2) ──► changes_requested ◄── Regenerar con comentario
```

## 1. Orden de generación por escenario

Cada capa usa como contexto solo lo ya **publicado** de las capas anteriores, para no construir sobre borradores.

1. Taxonomía (escenarios del bloque)
2. Ensayos clave del escenario
3. Familias y fármacos
4. Esquemas
5. Nodos y aristas del algoritmo, con `tiers` y `tier_note`
6. Capítulos de la Ruta (enlazados a ensayos, fármacos y nodos)
7. Casos clínicos (pareados: el mismo escenario en Tier 1, 2 y 3)
8. Preguntas de control por capítulo
9. Flashcards (derivadas de entidades publicadas)
10. Toxicidades relevantes de los fármacos del escenario

## 2. Contexto obligatorio en cada llamada

- Fragmentos de las fuentes con `authorized = true` (`content_sources`); el texto llega desde Storage, nunca desde la memoria del modelo.
- La tabla de Tiers (`drug_tier_availability`). Regla dura: en un caso Tier N, la opción correcta solo usa fármacos disponibles en Tier N.
- Las entidades ya publicadas del escenario, con sus ids, para enlazar en lugar de duplicar.
- La guía de estilo (sección 5).
- En una regeneración: la versión anterior y el `review_note` del revisor.

## 3. Reglas para el modelo (van en todas las plantillas)

- Responde solo con el JSON del esquema. Sin texto fuera del JSON.
- **No inventes DOIs, PMIDs, cifras ni nombres de ensayos.** Si una cifra no está en las fuentes dadas, deja el campo vacío y explica en `notes_for_reviewer`.
- Cada afirmación terapéutica cita el ensayo o la guía que la respalda.
- Distractores plausibles: conductas reales que serían correctas en otro escenario, otro Tier u otra época, nunca absurdas.
- Cada opción lleva su `explanation`: por qué es correcta o por qué falla en este escenario y Tier.
- El enunciado declara explícitamente el escenario y los recursos disponibles.

## 4. Formato de las plantillas

`pipeline/prompts/<tipo>.v<N>.md` con frontmatter:

```yaml
---
key: clinical_case
version: 3
schema: schemas/clinical_case.schema.json
model_env: ANTHROPIC_MODEL
temperature: 0.4
---
```

Cambiar una plantilla = nueva versión de archivo; nunca se edita una versión usada. `generation_jobs.prompt_version` la registra.

### Campos mínimos del caso clínico (JSON)

```json
{
  "title": "string",
  "tier": 1,
  "competency": "treatment_selection",
  "difficulty": 2,
  "vignette": "string",
  "vignette_data": [{ "label": "FEVI", "value": "58 %" }],
  "stem": "string",
  "options": [
    { "letter": "A", "body": "string", "hint": "string", "is_correct": false, "explanation": "string" }
  ],
  "rationale": "string",
  "guideline_ref": "string",
  "trial_ids": ["uuid de ensayos publicados"],
  "drug_ids": ["uuid de fármacos publicados"],
  "notes_for_reviewer": "string"
}
```

El esquema exige exactamente 5 opciones A–E y exactamente una `is_correct: true`.

## 5. Guía de estilo del contenido

- Español profesional entre pares; se trata de tú al usuario.
- Fármacos por su nombre genérico; siglas establecidas sin expandir (HR, IC, pCR, iDFS, ADC, iTKI).
- Dosis completas: `3.6 mg/kg IV q3w × 14 ciclos`. Estadística completa: `HR 0.50 (IC 95%: 0.39–0.64); p < 0.001`.
- Miles con punto (1.486), decimales con punto en cifras clínicas.
- Viñetas de 80 a 160 palabras; enunciados de una sola pregunta; opciones de longitud parecida.
- Narrativa de capítulos: 250 a 450 palabras, contada como en un seminario, del problema clínico de la época al cambio de estándar.

## 6. Verificaciones automáticas (`verification_checks`)

| check_name | Severidad | Qué comprueba |
| --- | --- | --- |
| `schema_valid` | block | El JSON cumple su esquema |
| `doi_exists` | block | Crossref responde para el DOI |
| `doi_title_match` | block | El título de Crossref coincide con el del ensayo (similitud ≥ 0.85) |
| `numbers_match_abstract` | warn | HR, IC y p aparecen en el abstract de PubMed |
| `one_correct_four_distractors` | block | 5 opciones, 1 correcta |
| `scenario_and_tier_in_stem` | block | El enunciado nombra el escenario y los recursos |
| `tier_drugs_available` | block | La opción correcta solo usa fármacos disponibles en ese Tier |
| `drugs_in_catalog` | warn | Los fármacos mencionados existen en `drugs` |
| `trials_published` | block | Los ensayos citados están publicados |
| `near_duplicate` | warn | Similitud alta con otra pregunta del escenario |

Al pasar todos los `block` la pieza va a `auto_verified`. Los `warn` se muestran al revisor.

## 7. Costos y trazabilidad

Cada job registra modelo, versión de plantilla, fuentes usadas, piezas creadas, piezas descartadas por el verificador, tokens y costo en USD. La mesa de revisión muestra el job de cada pieza.

## 8. Volumen y ritmo de revisión

Mama completa son unas 650 piezas. A 1–2 minutos por pieza, unas 15–20 horas de revisión. Genera por lotes pequeños (20–30 piezas) del escenario prioritario para que la cola nunca supere lo que el Dr. puede revisar en una sesión.

## 9. Límites y cuotas de la API LLM (Google AI Studio - Nivel Gratuito)

- **RPM (Requests Per Minute):** 15 RPM.
- **TPM (Tokens Per Minute):** 1,000,000 TPM.
- **RPD (Requests Per Day):**
  - Cuentas en nivel gratuito estándar: hasta 1,500 RPD.
  - Proyectos de AI Studio en nivel gratuito sin facturación vinculada o modelos preview (p. ej. `gemini-3.5-flash`): límite estricto de **20 RPD** por modelo y proyecto (`GenerateRequestsPerDayPerProjectPerModel-FreeTier`).
  - El reinicio de la cuota diaria se efectúa a las 00:00 PT (medianoche del Pacífico).
- **Estrategia de mitigación:**
  - **Generación por lotes (`--batch`):** solicita un array de $N$ piezas (por defecto 5) en una única llamada LLM para reducir el consumo de solicitudes en un 80 %.
  - **Modelos por tarea:** `LLM_MODEL_GEN`, `LLM_MODEL_REGEN` y `LLM_MODEL_FLASHCARD` permiten distribuir el consumo y utilizar variantes Flash-Lite donde baste.
  - **Detención limpia:** ante error HTTP 429 (`RESOURCE_EXHAUSTED`), el cliente lanza `QuotaExceededError` y cancela el trabajo sin reintentos ciegos.

