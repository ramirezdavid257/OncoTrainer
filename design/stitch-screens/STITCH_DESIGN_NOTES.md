---
name: Clinical Oncology Specialist & Resident Training Interface
colors:
  surface: '#f7f9ff'
  surface-dim: '#d6dae1'
  surface-bright: '#f7f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f0f4fb'
  surface-container: '#eaeef5'
  surface-container-high: '#e4e8ef'
  surface-container-highest: '#dee3ea'
  on-surface: '#171c21'
  on-surface-variant: '#42474f'
  inverse-surface: '#2c3136'
  inverse-on-surface: '#edf1f8'
  outline: '#72777f'
  outline-variant: '#c2c7d0'
  surface-tint: '#35618d'
  primary: '#00375e'
  on-primary: '#ffffff'
  primary-container: '#1f4e79'
  on-primary-container: '#95bff1'
  inverse-primary: '#a0cafc'
  secondary: '#55606a'
  on-secondary: '#ffffff'
  secondary-container: '#d8e4f0'
  on-secondary-container: '#5b6670'
  tertiary: '#4a3000'
  on-tertiary: '#ffffff'
  tertiary-container: '#674500'
  on-tertiary-container: '#f4af33'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#d1e4ff'
  primary-fixed-dim: '#a0cafc'
  on-primary-fixed: '#001d35'
  on-primary-fixed-variant: '#184974'
  secondary-fixed: '#d8e4f0'
  secondary-fixed-dim: '#bdc8d3'
  on-secondary-fixed: '#121d25'
  on-secondary-fixed-variant: '#3d4851'
  tertiary-fixed: '#ffddaf'
  tertiary-fixed-dim: '#ffba42'
  on-tertiary-fixed: '#281800'
  on-tertiary-fixed-variant: '#614000'
  background: '#f7f9ff'
  on-background: '#171c21'
  surface-variant: '#dee3ea'
typography:
  headline-lg:
    fontFamily: Inter
    fontSize: 1.75rem
    fontWeight: '700'
    lineHeight: 2.125rem
    letterSpacing: -0.02em
  headline-lg-mobile:
    fontFamily: Inter
    fontSize: 1.375rem
    fontWeight: '700'
    lineHeight: 1.75rem
    letterSpacing: -0.015em
  headline-md:
    fontFamily: Inter
    fontSize: 1.25rem
    fontWeight: '600'
    lineHeight: 1.625rem
    letterSpacing: -0.01em
  headline-sm:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: '600'
    lineHeight: 1.375rem
    letterSpacing: -0.005em
  body-lg:
    fontFamily: Inter
    fontSize: 1rem
    fontWeight: '400'
    lineHeight: 1.5rem
  body-md:
    fontFamily: Inter
    fontSize: 0.875rem
    fontWeight: '400'
    lineHeight: 1.3125rem
  body-sm:
    fontFamily: Inter
    fontSize: 0.75rem
    fontWeight: '400'
    lineHeight: 1.125rem
  clinical-data:
    fontFamily: IBM Plex Sans
    fontSize: 0.875rem
    fontWeight: '500'
    lineHeight: 1.25rem
    letterSpacing: 0.01em
  label-md:
    fontFamily: IBM Plex Sans
    fontSize: 0.75rem
    fontWeight: '600'
    lineHeight: 1rem
    letterSpacing: 0.04em
  label-sm:
    fontFamily: IBM Plex Sans
    fontSize: 0.6875rem
    fontWeight: '600'
    lineHeight: 0.875rem
    letterSpacing: 0.05em
spacing:
  gutter: 1rem
  gutter-mobile: 0.75rem
  margin: 1rem
  margin-desktop: 2rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system establishes a high-density, academic training environment tailored for oncologists, hematologists, and clinical oncology residents. The visual tone evokes the precision of peer-reviewed journals (e.g., *The Lancet Oncology*, *Journal of Clinical Oncology*) combined with the operational hygiene, restraint, and utility of professional medical tools.

### Design Movements & Principles
- **Clinical Functionalism:** High-clarity, objective layouts prioritizing scientific nomenclature, statistical parameters (hazard ratios, confidence intervals, survival metrics), and procedural decision trees.
- **Zero Decorative Noise:** Strictly no gradients, no glassmorphism, no rounded bubble aesthetics, no decorative vectors or illustrations, and no conversational emojis. Medical icons are strictly anatomical or standard clinical line indicators (stroke width: 1.5px).
- **Surface Hygiene:** Pure optical whites layered directly over high-legibility muted grounds (`#F5F7F9`). Contrast is created through structured 1px structural framing rather than heavy depth or shadow manipulation.
- **Tone:** Academic, sober, urgent yet calm, peer-level, strictly professional Spanish.

## Colors

The palette relies on standard medical oncology conventions, prioritizing contrast accessibility, fast scanning under high clinical fatigue, and distinct differentiation of clinical tiers (e.g., ESMO-MCBS scales, toxicities, diagnostic accuracy).

### Primary & Interface
- **Primary (`#1F4E79`):** Deep Petrol Blue. Dedicated to primary interactive elements, validated navigation triggers, selected question states, and official guideline tags (ESMO/NCCN).
- **Secondary (`#5B6670`):** Slate Grey. Secondary actions, inactive toggles, metadata headings, and contextual citations.
- **Surface Crisp (`#FFFFFF`):** Base canvas and primary study card cards.
- **Surface Subtle (`#F5F7F9`):** Ground background, code blocks, pharmacological calculation wrappers, and unselected options.
- **Border Crisp (`#D9DEE3`):** Universal 1px structural outline for all cards, cells, dividers, and inputs.

### Clinical & Evidence Tiers
- **Tier 1 / Success / Correct (`#2E7D32` on `#E8F3E9`):** High survival gain, positive study endpoint, validated clinical choice, Grade 1 toxicity.
- **Tier 2 / Warning / Intermediate (`#B26A00` on `#FEF3E2`):** Equivocal benefit, dose reduction threshold, ongoing trial evidence, Grade 2 toxicity.
- **Tier 3 / Critical / Incorrect (`#B3261E` on `#FBE9E7`):** Unmet survival endpoint, contraindicated regimen, incorrect diagnostic answer, Grade 3/4 toxicity alert.

### Retention & Continuity Accent
- **Progression / Gamification (`#C98A00` on `#FFF8E1`):** Daily streak counters (*racha diaria*), continuing medical education credits (CME), and clinical performance metrics. Strictly separated from error/warning states through distinct structural badge placement.

## Typography

The typography couples the dense, neutral readability of **Inter** for narrative patient stems, diagnostic summaries, and guideline paragraphs with **IBM Plex Sans** for technical labels, categorical taxonomy, and tabular metrics.

### Technical & Numerical Rules
- **Tabular Figures (`tnum`):** Enforce `font-variant-numeric: tabular-nums` across all statistical markers, trial outcomes, patient staging ($T_xN_xM_x$), survival curves ($HR = 0.68$, $95\%\,IC$), dosages ($mg/m^2$, $AUC$), and p-values ($p < 0.001$).
- **Editorial Sub-scripts and Super-scripts:** Explicit native baseline alignment for molecular markers ($EGFR^{T790M}$, $BRAF^{V600E}$, $HER2^{2+}$) to prevent line-height distortion in clinical prose.
- **Casing:** All micro-labels, clinical staging tags, and trial phases (e.g., `FASE III`, `ADJUVANCIA`, `TOXICIDAD G3`) use uppercase styling with tracking widened to `0.04em`–`0.05em`.

## Layout & Spacing

Layout geometry follows an exact **8pt spacing rhythm** with a strict 4pt sub-grid reserved for clinical chips, inline dosage tags, and tabular data density.

### Form Factors & Adaptation
- **Mobile-First Canvas:** Maximum content bounding box for handheld interaction: 480px centered on larger screens, running on fluid full-width inside standard phone displays with `16px` outer margins.
- **Tablet / Clinical Workstation:** Adapts to dual-pane split:
  - *Left Pane (60%):* Patient clinical vignette, imaging findings, lab panels, and timeline.
  - *Right Pane (40%):* Therapeutic decision tree, multiple-choice flashcard options, and rationale citations.
- **Vertical Scannability:** Medical stem questions limit paragraph line-length to 65 characters to prevent reading fatigue during hospital shifts.

## Elevation & Depth

This system avoids floating volumetric shadows or blurred glass membranes. Interface hierarchy is established through a **structural plane and hairline perimeter** strategy.

### Visual Depth Levels
1. **Canvas (Base Level):** Solid `#F5F7F9`. Serves as the backplane for views, settings, and navigation structures.
2. **Clinical Panel (Surface Level):** Solid `#FFFFFF` enclosed by a crisp `1px solid #D9DEE3`. Zero drop shadow. Used for medical cases, flashcard questions, and evidence summaries.
3. **Active / Interactive Selection:** `#FFFFFF` surrounded by a `2px solid #1F4E79`. 
4. **Persistent Overlays & Drug Interaction Modals:** Backing scrim uses `#1A1F24` at 40% opacity. The modal container sits on `#FFFFFF` with an unblurred bounding border of `1px solid #D9DEE3` and a discrete downward offset shadow for separation: `0 4px 12px rgba(26, 31, 36, 0.08)`.

## Shapes

To mirror the precision of laboratory instrumentation and academic papers, corners do not use expansive or circular radiuses. A strict **2px micro-radius** or **sharp 0px profile** is applied systematically across all interactive containers.

- **Micro-Radius (2px):** Applied to buttons, input fields, flashcard cards, and diagnostic options. Retains a technical, exact edge while mitigating screen-aliasing artifacts on mobile glass.
- **Inline Pill Radii Exception:** Only status pills displaying evidence tiers or clinical trial stages utilize a constrained `2px` rectangular boundary—never capsule or rounded pill shapes.

## Components

### Botones (Buttons)
- **Primario (Primary):** Background `#1F4E79`, text `#FFFFFF`, border none, height 44px, micro-radius 2px. Font: Inter Medium 14px. State `:active` transitions to `#153655`.
- **Secundario / Esquema (Outlined):** Background `#FFFFFF`, border `1px solid #D9DEE3`, text `#1A1F24`. `:hover` / `:active` triggers background `#F5F7F9` with border `#5B6670`.
- **Destructivo / Contraindicación:** Background `#FBE9E7`, border `1px solid #B3261E`, text `#B3261E`.

### Tarjetas de Caso Clínico y Flashcards (Cards)
- **Estructura:** Background `#FFFFFF`, border `1px solid #D9DEE3`, radius 2px, padding `16px`.
- **Cabecera de Evidencia:** Distinct top meta-bar displaying tumor type (e.g., `CÁNCER DE PULMÓN NO MICROCRÍTICO`), guideline reference (`NCCN v.2.2024`), and evidence category in `0.6875rem` uppercase bold.

### Opciones de Respuesta y Selección (Clinical Multiple Choice)
- **Estado Reposo (Default):** Background `#FFFFFF`, border `1px solid #D9DEE3`, padding `12px 16px`, alignment left. Indicator is an alphanumeric index (`A`, `B`, `C`, `D`) enclosed in a `20x20px` square with `1px solid #D9DEE3`.
- **Correcto (Validated):** Background `#E8F3E9`, border `2px solid #2E7D32`, text `#1A1F24`. Displays an embedded clinical rationale box below the answer.
- **Incorrecto (Error):** Background `#FBE9E7`, border `2px solid #B3261E`, text `#1A1F24`. Includes an inline strike-through on non-viable therapeutic agents.

### Chips de Evidencia y Biomarcadores (Chips & Tags)
- **Dimensiones:** Height 22px, padding `0 6px`, radius 2px, font IBM Plex Sans 11px uppercase bold.
- **Variantes de Biomarcador:**
  - Positivo / Mutado: Background `#F5F7F9`, border `1px solid #1F4E79`, text `#1F4E79`.
  - Salvaje / No Mutado (Wild-Type): Background `#FFFFFF`, border `1px solid #D9DEE3`, text `#5B6670`.

### Tablas de Datos Clínicos y Farmacología (Clinical Tables)
- **Formato:** Condensed row height (36px), zero alternating zebra colors. Every row is partitioned by a `1px solid #D9DEE3` underline.
- **Alineación:** Regimen and target names aligned left; hazard ratios, OS (overall survival), PFS (progression-free survival), and dosages right-aligned in tabular IBM Plex Sans.

### Contadores de Racha y Rendimiento (Gamification / Stats)
- **Bloque de Progreso:** Contained in a crisp box with background `#FFF8E1` and border `1px solid #C98A00`. Uses a flame or counter indicator accompanied by text: `14 DÍAS CONSECUTIVOS · 88% PRECISIÓN ESMO`.