import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { PipelineConfig, loadPipelineConfig } from '../config/env';

export interface GenerationJobRecord {
  id?: string;
  entity_type: string;
  scope: Record<string, unknown>;
  prompt_key: string;
  prompt_version: string;
  model: string;
  source_ids?: string[];
  status?: 'queued' | 'running' | 'done' | 'failed' | 'cancelled';
  requested_by?: string;
  items_created?: number;
  items_rejected_auto?: number;
  cost_usd?: number;
  error?: string | null;
  started_at?: string;
  finished_at?: string;
}

export function createPipelineSupabaseClient(configOverride?: Partial<PipelineConfig>): SupabaseClient {
  const config = loadPipelineConfig(configOverride);

  if (!config.supabaseUrl || !config.supabaseServiceRoleKey) {
    throw new Error(
      'Faltan credenciales de Supabase (VITE_SUPABASE_URL o E2E_SUPABASE_SERVICE_ROLE_KEY). Revisa app/.env.local'
    );
  }

  return createClient(config.supabaseUrl, config.supabaseServiceRoleKey, {
    auth: {
      autoRefreshToken: false,
      persistSession: false
    }
  });
}
