# OncoTrainer

Gamified clinical-case trainer for medical oncology residents and specialists. Evidence-based breast cancer cases, learning routes and decision algorithms adapted to two resource settings (limited and optimal), with an AI-assisted content pipeline and clinical review. React + Vite + Supabase PWA.

## Overview

- **Aprender (Learn):** Interactive seminar-style learning route with interactive clinical decision algorithms and evidence summaries.
- **Practicar (Practice):** Evidence-based multiple-choice clinical cases with immediate clinical feedback, guideline anchors (ESMO, ASCO, NCCN), and randomized distractors.
- **Dual Resource Settings:** Tailored clinical decisions for optimal settings (Tier 1) and resource-limited public systems (Tier 3).
- **Farmacología (Pharmacology):** Essential oncology drug monographs with dosing, indications, and tier availability.
- **Clinical Content Factory:** Structured pipeline with automated clinical checks, CrossRef/PubMed trial verification, and human expert review board.

## Tech Stack

- **Frontend:** React 18, Vite, TypeScript, React Router, TanStack Query, Zustand, CSS Modules (tokens-based).
- **Backend:** Supabase (PostgreSQL with Row Level Security, Auth, Storage, Edge Functions).
- **Pipeline:** Node.js 22 + TypeScript pipeline for evidence ingestion, validation, and verification.
- **Testing:** Vitest, Testing Library, Playwright, Supabase SQL tests.

## Getting Started Locally

### Prerequisites

- Node.js 22.x or later
- npm 10.x or later
- Docker (optional, for local Supabase development)

### Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/ramirezdavid257/OncoTrainer.git
   cd OncoTrainer
   ```

2. Install root dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Copy the example environment files and provide your Supabase instance credentials:
   ```bash
   cp app/.env.example app/.env.local
   cp pipeline/.env.example pipeline/.env.local
   ```

   Required variables in `app/.env.local`:
   ```env
   VITE_SUPABASE_URL=https://your-project.supabase.co
   VITE_SUPABASE_ANON_KEY=your-anon-key
   ```

   Required variables in `pipeline/.env.local`:
   ```env
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_SERVICE_ROLE_KEY=your-service-role-key
   GEMINI_API_KEY=your-gemini-key
   ```

4. Start the development server:
   ```bash
   npm run dev
   ```

5. Run test suites:
   ```bash
   npm run lint
   npm run typecheck
   npm test
   ```

## Project Structure

```
OncoTrainer/
├── app/                  # React 18 + Vite PWA frontend
│   └── src/
│       ├── design-system/# Tokens CSS and base components
│       ├── features/     # Feature modules (aprender, practicar, etc.)
│       └── dev/          # Dev fixtures and kit
├── design/               # Design tokens and reference specs
├── docs/                 # Product documentation, roadmap, and reviews
├── pipeline/             # Content generation and verification pipeline
├── scripts/              # Utility scripts for database and content
└── supabase/             # Database migrations, tests, and seeds
```

## License

Private and proprietary. All rights reserved.
