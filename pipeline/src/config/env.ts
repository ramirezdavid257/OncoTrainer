import fs from 'node:fs';
import path from 'node:path';
import { getRepoRoot } from '../prompts/promptLoader';

export interface PipelineConfig {
  llmBaseUrl: string;
  llmApiKey: string;
  llmModel: string;
  llmModelGen: string;
  llmModelRegen: string;
  llmModelFlashcard: string;
  llmMaxTokens: number;
  supabaseUrl: string;
  supabaseAnonKey?: string;
  supabaseServiceRoleKey: string;
  contactEmail: string;
  ncbiApiKey?: string;
  aiCoordinatorEmail?: string;
  aiCoordinatorPassword?: string;
}

function parseEnvFile(filePath: string): Record<string, string> {
  const vars: Record<string, string> = {};
  if (!fs.existsSync(filePath)) return vars;

  const content = fs.readFileSync(filePath, 'utf8');
  for (const line of content.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIdx = trimmed.indexOf('=');
    if (eqIdx !== -1) {
      const keyName = trimmed.slice(0, eqIdx).trim();
      const val = trimmed.slice(eqIdx + 1).trim().replace(/^['"]|['"]$/g, '');
      vars[keyName] = val;
    }
  }
  return vars;
}

export function loadPipelineConfig(overrides: Partial<PipelineConfig> = {}): PipelineConfig {
  const root = getRepoRoot();
  const pipelineEnv = parseEnvFile(path.resolve(root, 'pipeline/.env.local'));
  const appEnv = parseEnvFile(path.resolve(root, 'app/.env.local'));

  const llmBaseUrl =
    overrides.llmBaseUrl ||
    process.env.LLM_BASE_URL ||
    pipelineEnv.LLM_BASE_URL ||
    'https://generativelanguage.googleapis.com/v1beta/openai/';

  const llmApiKey =
    overrides.llmApiKey ||
    process.env.LLM_API_KEY ||
    pipelineEnv.LLM_API_KEY ||
    '';

  const llmModel =
    overrides.llmModel ||
    process.env.LLM_MODEL ||
    pipelineEnv.LLM_MODEL ||
    'gemini-3.5-flash';

  const llmModelGen =
    overrides.llmModelGen ||
    process.env.LLM_MODEL_GEN ||
    pipelineEnv.LLM_MODEL_GEN ||
    llmModel;

  const llmModelRegen =
    overrides.llmModelRegen ||
    process.env.LLM_MODEL_REGEN ||
    pipelineEnv.LLM_MODEL_REGEN ||
    llmModel;

  const llmModelFlashcard =
    overrides.llmModelFlashcard ||
    process.env.LLM_MODEL_FLASHCARD ||
    pipelineEnv.LLM_MODEL_FLASHCARD ||
    llmModel;

  const llmMaxTokens =
    overrides.llmMaxTokens ||
    Number(process.env.LLM_MAX_TOKENS || pipelineEnv.LLM_MAX_TOKENS || 16384);

  const supabaseUrl =
    overrides.supabaseUrl ||
    process.env.SUPABASE_URL ||
    process.env.VITE_SUPABASE_URL ||
    pipelineEnv.SUPABASE_URL ||
    pipelineEnv.VITE_SUPABASE_URL ||
    appEnv.VITE_SUPABASE_URL ||
    '';

  const supabaseAnonKey =
    overrides.supabaseAnonKey ||
    process.env.SUPABASE_ANON_KEY ||
    process.env.VITE_SUPABASE_ANON_KEY ||
    pipelineEnv.SUPABASE_ANON_KEY ||
    pipelineEnv.VITE_SUPABASE_ANON_KEY ||
    appEnv.VITE_SUPABASE_ANON_KEY ||
    '';

  const supabaseServiceRoleKey =
    overrides.supabaseServiceRoleKey ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    process.env.E2E_SUPABASE_SERVICE_ROLE_KEY ||
    pipelineEnv.SUPABASE_SERVICE_ROLE_KEY ||
    pipelineEnv.E2E_SUPABASE_SERVICE_ROLE_KEY ||
    appEnv.E2E_SUPABASE_SERVICE_ROLE_KEY ||
    '';

  const contactEmail =
    overrides.contactEmail ||
    process.env.CONTACT_EMAIL ||
    pipelineEnv.CONTACT_EMAIL ||
    'dev@oncotrainer.local';

  const ncbiApiKey =
    overrides.ncbiApiKey ||
    process.env.NCBI_API_KEY ||
    pipelineEnv.NCBI_API_KEY ||
    '';

  const aiCoordinatorEmail =
    overrides.aiCoordinatorEmail ||
    process.env.AI_COORDINATOR_EMAIL ||
    pipelineEnv.AI_COORDINATOR_EMAIL ||
    appEnv.AI_COORDINATOR_EMAIL ||
    'coordinador-ia@oncotrainer.local';

  const aiCoordinatorPassword =
    overrides.aiCoordinatorPassword ||
    process.env.AI_COORDINATOR_PASSWORD ||
    pipelineEnv.AI_COORDINATOR_PASSWORD ||
    appEnv.AI_COORDINATOR_PASSWORD ||
    '';

  return {
    llmBaseUrl,
    llmApiKey,
    llmModel,
    llmModelGen,
    llmModelRegen,
    llmModelFlashcard,
    llmMaxTokens,
    supabaseUrl,
    supabaseAnonKey,
    supabaseServiceRoleKey,
    contactEmail,
    ncbiApiKey,
    aiCoordinatorEmail,
    aiCoordinatorPassword
  };
}
