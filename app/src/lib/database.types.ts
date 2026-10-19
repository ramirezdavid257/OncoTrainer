export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type UserRole = 'resident' | 'specialist' | 'validator' | 'editor' | 'admin';
export type ContentStatus =
  | 'draft_ai'
  | 'auto_verified'
  | 'in_review'
  | 'changes_requested'
  | 'approved'
  | 'published'
  | 'rejected'
  | 'archived';

export type Competency =
  | 'treatment_selection'
  | 'toxicity_management'
  | 'dose_adjustment'
  | 'progression_strategy'
  | 'diagnosis_staging'
  | 'pharmacology';

export type ContentOrigin = 'ai' | 'human' | 'community';

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string;
          full_name: string | null;
          display_name: string | null;
          role: UserRole;
          residency_year: number | null;
          specialty: string | null;
          institution: string | null;
          country: string | null;
          years_experience: number | null;
          default_tier: number;
          locale: string;
          orcid: string | null;
          researchgate_url: string | null;
          linkedin_url: string | null;
          x_handle: string | null;
          avatar_url: string | null;
          declared_role: 'resident' | 'specialist';
          interest_block_ids: string[];
          specialist_verified_at: string | null;
          specialist_verified_by: string | null;
          onboarding_done: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          full_name?: string | null;
          display_name?: string | null;
          role?: UserRole;
          declared_role?: 'resident' | 'specialist';
          residency_year?: number | null;
          specialty?: string | null;
          institution?: string | null;
          country?: string | null;
          years_experience?: number | null;
          default_tier?: number;
          locale?: string;
          orcid?: string | null;
          researchgate_url?: string | null;
          linkedin_url?: string | null;
          x_handle?: string | null;
          avatar_url?: string | null;
          interest_block_ids?: string[];
          specialist_verified_at?: string | null;
          specialist_verified_by?: string | null;
          onboarding_done?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          full_name?: string | null;
          display_name?: string | null;
          role?: UserRole;
          declared_role?: 'resident' | 'specialist';
          residency_year?: number | null;
          specialty?: string | null;
          institution?: string | null;
          country?: string | null;
          years_experience?: number | null;
          default_tier?: number;
          locale?: string;
          orcid?: string | null;
          researchgate_url?: string | null;
          linkedin_url?: string | null;
          x_handle?: string | null;
          avatar_url?: string | null;
          interest_block_ids?: string[];
          specialist_verified_at?: string | null;
          specialist_verified_by?: string | null;
          onboarding_done?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
      blocks: {
        Row: {
          id: string;
          slug: string;
          name: string;
          description: string | null;
          sort: number;
          status: ContentStatus;
          origin: ContentOrigin;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          description?: string | null;
          sort?: number;
          status?: ContentStatus;
          origin?: ContentOrigin;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          name?: string;
          description?: string | null;
          sort?: number;
          status?: ContentStatus;
          origin?: ContentOrigin;
          created_at?: string;
          updated_at?: string;
        };
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      current_role_name: {
        Args: Record<PropertyKey, never>;
        Returns: UserRole;
      };
      award_xp: {
        Args: {
          target_user_id: string;
          amount: number;
          reason_code: string;
          entity_type?: string;
          entity_id?: string;
        };
        Returns: number;
      };
    };
    Enums: {
      user_role: UserRole;
      content_status: ContentStatus;
      competency: Competency;
      content_origin: ContentOrigin;
    };
  };
}
