export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      achievements: {
        Row: {
          code: string;
          description: string;
          kind: string;
          name: string;
          sort: number;
          threshold: number;
          xp_reward: number;
        };
        ComputedFields: never;
        Insert: {
          code: string;
          description: string;
          kind: string;
          name: string;
          sort?: number;
          threshold: number;
          xp_reward?: number;
        };
        Update: {
          code?: string;
          description?: string;
          kind?: string;
          name?: string;
          sort?: number;
          threshold?: number;
          xp_reward?: number;
        };
        Relationships: [];
      };
      ai_reviews: {
        Row: {
          created_at: string;
          critique: string | null;
          entity_id: string;
          entity_type: string;
          id: number;
          latency_ms: number | null;
          matches_key: boolean;
          model: string;
          reviewer_role: string;
          rubric: NonNullable<Json>;
          selected_letter: string;
          tokens_used: number | null;
          version: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          critique?: string | null;
          entity_id: string;
          entity_type?: string;
          id?: never;
          latency_ms?: number | null;
          matches_key: boolean;
          model: string;
          reviewer_role: string;
          rubric?: NonNullable<Json>;
          selected_letter: string;
          tokens_used?: number | null;
          version: number;
        };
        Update: {
          created_at?: string;
          critique?: string | null;
          entity_id?: string;
          entity_type?: string;
          id?: never;
          latency_ms?: number | null;
          matches_key?: boolean;
          model?: string;
          reviewer_role?: string;
          rubric?: NonNullable<Json>;
          selected_letter?: string;
          tokens_used?: number | null;
          version?: number;
        };
        Relationships: [];
      };
      algorithm_edges: {
        Row: {
          from_node: string;
          id: string;
          label: string | null;
          scenario_id: string;
          sort: number;
          to_node: string;
          tone: string;
        };
        ComputedFields: never;
        Insert: {
          from_node: string;
          id?: string;
          label?: string | null;
          scenario_id: string;
          sort?: number;
          to_node: string;
          tone?: string;
        };
        Update: {
          from_node?: string;
          id?: string;
          label?: string | null;
          scenario_id?: string;
          sort?: number;
          to_node?: string;
          tone?: string;
        };
        Relationships: [
          {
            foreignKeyName: "algorithm_edges_from_node_fkey";
            columns: ["from_node"];
            isOneToOne: false;
            referencedRelation: "algorithm_nodes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "algorithm_edges_scenario_id_fkey";
            columns: ["scenario_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["scenario_id"];
          },
          {
            foreignKeyName: "algorithm_edges_scenario_id_fkey";
            columns: ["scenario_id"];
            isOneToOne: false;
            referencedRelation: "scenarios";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "algorithm_edges_to_node_fkey";
            columns: ["to_node"];
            isOneToOne: false;
            referencedRelation: "algorithm_nodes";
            referencedColumns: ["id"];
          },
        ];
      };
      algorithm_nodes: {
        Row: {
          created_at: string;
          detail: string | null;
          evidence_level: string | null;
          generation_job_id: string | null;
          id: string;
          kicker: string | null;
          kind: string;
          origin: Database["public"]["Enums"]["content_origin"];
          published_at: string | null;
          regimen_id: string | null;
          review_note: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          scenario_id: string;
          sort: number;
          status: Database["public"]["Enums"]["content_status"];
          tier_note: string | null;
          tiers: number[];
          title: string;
          updated_at: string;
          version: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          detail?: string | null;
          evidence_level?: string | null;
          generation_job_id?: string | null;
          id?: string;
          kicker?: string | null;
          kind: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          published_at?: string | null;
          regimen_id?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          scenario_id: string;
          sort?: number;
          status?: Database["public"]["Enums"]["content_status"];
          tier_note?: string | null;
          tiers?: number[];
          title: string;
          updated_at?: string;
          version?: number;
        };
        Update: {
          created_at?: string;
          detail?: string | null;
          evidence_level?: string | null;
          generation_job_id?: string | null;
          id?: string;
          kicker?: string | null;
          kind?: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          published_at?: string | null;
          regimen_id?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          scenario_id?: string;
          sort?: number;
          status?: Database["public"]["Enums"]["content_status"];
          tier_note?: string | null;
          tiers?: number[];
          title?: string;
          updated_at?: string;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "algorithm_nodes_generation_job_id_fkey";
            columns: ["generation_job_id"];
            isOneToOne: false;
            referencedRelation: "generation_jobs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "algorithm_nodes_regimen_id_fkey";
            columns: ["regimen_id"];
            isOneToOne: false;
            referencedRelation: "regimens";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "algorithm_nodes_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "algorithm_nodes_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "algorithm_nodes_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "algorithm_nodes_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "algorithm_nodes_scenario_id_fkey";
            columns: ["scenario_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["scenario_id"];
          },
          {
            foreignKeyName: "algorithm_nodes_scenario_id_fkey";
            columns: ["scenario_id"];
            isOneToOne: false;
            referencedRelation: "scenarios";
            referencedColumns: ["id"];
          },
        ];
      };
      appeal_supports: {
        Row: {
          appeal_id: string;
          created_at: string;
          doi: string | null;
          note: string | null;
          user_id: string;
          weight: number;
        };
        ComputedFields: never;
        Insert: {
          appeal_id: string;
          created_at?: string;
          doi?: string | null;
          note?: string | null;
          user_id: string;
          weight: number;
        };
        Update: {
          appeal_id?: string;
          created_at?: string;
          doi?: string | null;
          note?: string | null;
          user_id?: string;
          weight?: number;
        };
        Relationships: [
          {
            foreignKeyName: "appeal_supports_appeal_id_fkey";
            columns: ["appeal_id"];
            isOneToOne: false;
            referencedRelation: "appeals";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "appeal_supports_appeal_id_fkey";
            columns: ["appeal_id"];
            isOneToOne: false;
            referencedRelation: "debates";
            referencedColumns: ["appeal_id"];
          },
          {
            foreignKeyName: "appeal_supports_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "appeal_supports_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "appeal_supports_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "appeal_supports_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      appeals: {
        Row: {
          argument: string;
          created_at: string;
          doi: string;
          id: string;
          opened_by: string;
          proposed_letter: string | null;
          question_id: string;
          question_version: number;
          resolution: string | null;
          resolved_at: string | null;
          resolved_by: string | null;
          status: string;
          weight: number;
        };
        ComputedFields: never;
        Insert: {
          argument: string;
          created_at?: string;
          doi: string;
          id?: string;
          opened_by: string;
          proposed_letter?: string | null;
          question_id: string;
          question_version: number;
          resolution?: string | null;
          resolved_at?: string | null;
          resolved_by?: string | null;
          status?: string;
          weight?: number;
        };
        Update: {
          argument?: string;
          created_at?: string;
          doi?: string;
          id?: string;
          opened_by?: string;
          proposed_letter?: string | null;
          question_id?: string;
          question_version?: number;
          resolution?: string | null;
          resolved_at?: string | null;
          resolved_by?: string | null;
          status?: string;
          weight?: number;
        };
        Relationships: [
          {
            foreignKeyName: "appeals_opened_by_fkey";
            columns: ["opened_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "appeals_opened_by_fkey";
            columns: ["opened_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "appeals_opened_by_fkey";
            columns: ["opened_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "appeals_opened_by_fkey";
            columns: ["opened_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "appeals_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "blind_review_exceptions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "appeals_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "debates";
            referencedColumns: ["question_id"];
          },
          {
            foreignKeyName: "appeals_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "questions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "appeals_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "questions_public";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "appeals_resolved_by_fkey";
            columns: ["resolved_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "appeals_resolved_by_fkey";
            columns: ["resolved_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "appeals_resolved_by_fkey";
            columns: ["resolved_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "appeals_resolved_by_fkey";
            columns: ["resolved_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      blocks: {
        Row: {
          created_at: string;
          description: string | null;
          generation_job_id: string | null;
          id: string;
          name: string;
          origin: Database["public"]["Enums"]["content_origin"];
          published_at: string | null;
          review_note: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          slug: string;
          sort: number;
          status: Database["public"]["Enums"]["content_status"];
          updated_at: string;
          version: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          description?: string | null;
          generation_job_id?: string | null;
          id?: string;
          name: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          published_at?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          slug: string;
          sort?: number;
          status?: Database["public"]["Enums"]["content_status"];
          updated_at?: string;
          version?: number;
        };
        Update: {
          created_at?: string;
          description?: string | null;
          generation_job_id?: string | null;
          id?: string;
          name?: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          published_at?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          slug?: string;
          sort?: number;
          status?: Database["public"]["Enums"]["content_status"];
          updated_at?: string;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "blocks_generation_job_id_fkey";
            columns: ["generation_job_id"];
            isOneToOne: false;
            referencedRelation: "generation_jobs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "blocks_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "blocks_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "blocks_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "blocks_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      chapter_drugs: {
        Row: {
          chapter_id: string;
          drug_id: string;
          emphasis: boolean;
        };
        ComputedFields: never;
        Insert: {
          chapter_id: string;
          drug_id: string;
          emphasis?: boolean;
        };
        Update: {
          chapter_id?: string;
          drug_id?: string;
          emphasis?: boolean;
        };
        Relationships: [
          {
            foreignKeyName: "chapter_drugs_chapter_id_fkey";
            columns: ["chapter_id"];
            isOneToOne: false;
            referencedRelation: "route_chapters";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "chapter_drugs_drug_id_fkey";
            columns: ["drug_id"];
            isOneToOne: false;
            referencedRelation: "drugs";
            referencedColumns: ["id"];
          },
        ];
      };
      chapter_nodes: {
        Row: {
          chapter_id: string;
          node_id: string;
        };
        ComputedFields: never;
        Insert: {
          chapter_id: string;
          node_id: string;
        };
        Update: {
          chapter_id?: string;
          node_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "chapter_nodes_chapter_id_fkey";
            columns: ["chapter_id"];
            isOneToOne: false;
            referencedRelation: "route_chapters";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "chapter_nodes_node_id_fkey";
            columns: ["node_id"];
            isOneToOne: false;
            referencedRelation: "algorithm_nodes";
            referencedColumns: ["id"];
          },
        ];
      };
      chapter_progress: {
        Row: {
          chapter_id: string;
          completed_at: string | null;
          started_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          chapter_id: string;
          completed_at?: string | null;
          started_at?: string;
          user_id: string;
        };
        Update: {
          chapter_id?: string;
          completed_at?: string | null;
          started_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "chapter_progress_chapter_id_fkey";
            columns: ["chapter_id"];
            isOneToOne: false;
            referencedRelation: "route_chapters";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "chapter_progress_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "chapter_progress_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "chapter_progress_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "chapter_progress_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      chapter_trials: {
        Row: {
          chapter_id: string;
          sort: number;
          trial_id: string;
        };
        ComputedFields: never;
        Insert: {
          chapter_id: string;
          sort?: number;
          trial_id: string;
        };
        Update: {
          chapter_id?: string;
          sort?: number;
          trial_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "chapter_trials_chapter_id_fkey";
            columns: ["chapter_id"];
            isOneToOne: false;
            referencedRelation: "route_chapters";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "chapter_trials_trial_id_fkey";
            columns: ["trial_id"];
            isOneToOne: false;
            referencedRelation: "trials";
            referencedColumns: ["id"];
          },
        ];
      };
      content_registry: {
        Row: {
          entity_type: string;
          label: string;
          sort: number;
        };
        ComputedFields: never;
        Insert: {
          entity_type: string;
          label: string;
          sort?: number;
        };
        Update: {
          entity_type?: string;
          label?: string;
          sort?: number;
        };
        Relationships: [];
      };
      content_sources: {
        Row: {
          authorized: boolean;
          created_at: string;
          id: string;
          kind: string;
          name: string;
          notes: string | null;
          storage_path: string | null;
          url: string | null;
          version: string | null;
        };
        ComputedFields: never;
        Insert: {
          authorized?: boolean;
          created_at?: string;
          id?: string;
          kind: string;
          name: string;
          notes?: string | null;
          storage_path?: string | null;
          url?: string | null;
          version?: string | null;
        };
        Update: {
          authorized?: boolean;
          created_at?: string;
          id?: string;
          kind?: string;
          name?: string;
          notes?: string | null;
          storage_path?: string | null;
          url?: string | null;
          version?: string | null;
        };
        Relationships: [];
      };
      content_versions: {
        Row: {
          entity_id: string;
          entity_type: string;
          publication_mode: Database["public"]["Enums"]["publication_mode"];
          published_at: string;
          published_by: string | null;
          snapshot: NonNullable<Json>;
          version: number;
        };
        ComputedFields: never;
        Insert: {
          entity_id: string;
          entity_type: string;
          publication_mode?: Database["public"]["Enums"]["publication_mode"];
          published_at?: string;
          published_by?: string | null;
          snapshot: NonNullable<Json>;
          version: number;
        };
        Update: {
          entity_id?: string;
          entity_type?: string;
          publication_mode?: Database["public"]["Enums"]["publication_mode"];
          published_at?: string;
          published_by?: string | null;
          snapshot?: NonNullable<Json>;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "content_versions_published_by_fkey";
            columns: ["published_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "content_versions_published_by_fkey";
            columns: ["published_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "content_versions_published_by_fkey";
            columns: ["published_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "content_versions_published_by_fkey";
            columns: ["published_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      drug_adverse_events: {
        Row: {
          drug_id: string;
          event: string;
          frequency: string | null;
          id: string;
          management: string | null;
          must_know: boolean;
          sort: number;
          toxicity_id: string | null;
        };
        ComputedFields: never;
        Insert: {
          drug_id: string;
          event: string;
          frequency?: string | null;
          id?: string;
          management?: string | null;
          must_know?: boolean;
          sort?: number;
          toxicity_id?: string | null;
        };
        Update: {
          drug_id?: string;
          event?: string;
          frequency?: string | null;
          id?: string;
          management?: string | null;
          must_know?: boolean;
          sort?: number;
          toxicity_id?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "drug_adverse_events_drug_id_fkey";
            columns: ["drug_id"];
            isOneToOne: false;
            referencedRelation: "drugs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "drug_adverse_events_toxicity_id_fkey";
            columns: ["toxicity_id"];
            isOneToOne: false;
            referencedRelation: "toxicities";
            referencedColumns: ["id"];
          },
        ];
      };
      drug_families: {
        Row: {
          created_at: string;
          generation_job_id: string | null;
          id: string;
          mechanism: string | null;
          moa_template: string | null;
          name: string;
          origin: Database["public"]["Enums"]["content_origin"];
          published_at: string | null;
          review_note: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          short_label: string;
          slug: string;
          sort: number;
          status: Database["public"]["Enums"]["content_status"];
          updated_at: string;
          version: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          generation_job_id?: string | null;
          id?: string;
          mechanism?: string | null;
          moa_template?: string | null;
          name: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          published_at?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          short_label: string;
          slug: string;
          sort?: number;
          status?: Database["public"]["Enums"]["content_status"];
          updated_at?: string;
          version?: number;
        };
        Update: {
          created_at?: string;
          generation_job_id?: string | null;
          id?: string;
          mechanism?: string | null;
          moa_template?: string | null;
          name?: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          published_at?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          short_label?: string;
          slug?: string;
          sort?: number;
          status?: Database["public"]["Enums"]["content_status"];
          updated_at?: string;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "drug_families_generation_job_id_fkey";
            columns: ["generation_job_id"];
            isOneToOne: false;
            referencedRelation: "generation_jobs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "drug_families_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "drug_families_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "drug_families_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "drug_families_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      drug_tier_availability: {
        Row: {
          available: boolean;
          drug_id: string;
          notes: string | null;
          tier: number;
          updated_at: string;
          updated_by: string | null;
        };
        ComputedFields: never;
        Insert: {
          available: boolean;
          drug_id: string;
          notes?: string | null;
          tier: number;
          updated_at?: string;
          updated_by?: string | null;
        };
        Update: {
          available?: boolean;
          drug_id?: string;
          notes?: string | null;
          tier?: number;
          updated_at?: string;
          updated_by?: string | null;
        };
        Relationships: [
          {
            foreignKeyName: "drug_tier_availability_drug_id_fkey";
            columns: ["drug_id"];
            isOneToOne: false;
            referencedRelation: "drugs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "drug_tier_availability_updated_by_fkey";
            columns: ["updated_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "drug_tier_availability_updated_by_fkey";
            columns: ["updated_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "drug_tier_availability_updated_by_fkey";
            columns: ["updated_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "drug_tier_availability_updated_by_fkey";
            columns: ["updated_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      drugs: {
        Row: {
          abbreviation: string | null;
          brand_names: string[];
          created_at: string;
          family_id: string | null;
          generation_job_id: string | null;
          generic_name: string;
          hepatic_adjustment: string | null;
          id: string;
          interactions: string | null;
          mechanism: string | null;
          moa_template: string | null;
          monitoring: string | null;
          origin: Database["public"]["Enums"]["content_origin"];
          pearls: string | null;
          premedication: string | null;
          published_at: string | null;
          renal_adjustment: string | null;
          review_note: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          routes: string[];
          search_vector: unknown;
          status: Database["public"]["Enums"]["content_status"];
          target: string | null;
          updated_at: string;
          usual_dosing: string | null;
          version: number;
        };
        ComputedFields: never;
        Insert: {
          abbreviation?: string | null;
          brand_names?: string[];
          created_at?: string;
          family_id?: string | null;
          generation_job_id?: string | null;
          generic_name: string;
          hepatic_adjustment?: string | null;
          id?: string;
          interactions?: string | null;
          mechanism?: string | null;
          moa_template?: string | null;
          monitoring?: string | null;
          origin?: Database["public"]["Enums"]["content_origin"];
          pearls?: string | null;
          premedication?: string | null;
          published_at?: string | null;
          renal_adjustment?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          routes?: string[];
          search_vector?: never;
          status?: Database["public"]["Enums"]["content_status"];
          target?: string | null;
          updated_at?: string;
          usual_dosing?: string | null;
          version?: number;
        };
        Update: {
          abbreviation?: string | null;
          brand_names?: string[];
          created_at?: string;
          family_id?: string | null;
          generation_job_id?: string | null;
          generic_name?: string;
          hepatic_adjustment?: string | null;
          id?: string;
          interactions?: string | null;
          mechanism?: string | null;
          moa_template?: string | null;
          monitoring?: string | null;
          origin?: Database["public"]["Enums"]["content_origin"];
          pearls?: string | null;
          premedication?: string | null;
          published_at?: string | null;
          renal_adjustment?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          routes?: string[];
          search_vector?: never;
          status?: Database["public"]["Enums"]["content_status"];
          target?: string | null;
          updated_at?: string;
          usual_dosing?: string | null;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "drugs_family_id_fkey";
            columns: ["family_id"];
            isOneToOne: false;
            referencedRelation: "drug_families";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "drugs_generation_job_id_fkey";
            columns: ["generation_job_id"];
            isOneToOne: false;
            referencedRelation: "generation_jobs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "drugs_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "drugs_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "drugs_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "drugs_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      flashcards: {
        Row: {
          back: string;
          block_id: string | null;
          created_at: string;
          deck: string;
          detail: string | null;
          drug_id: string | null;
          front: string;
          generation_job_id: string | null;
          id: string;
          origin: Database["public"]["Enums"]["content_origin"];
          published_at: string | null;
          review_note: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          scenario_id: string | null;
          status: Database["public"]["Enums"]["content_status"];
          toxicity_id: string | null;
          trial_id: string | null;
          updated_at: string;
          version: number;
        };
        ComputedFields: never;
        Insert: {
          back: string;
          block_id?: string | null;
          created_at?: string;
          deck?: string;
          detail?: string | null;
          drug_id?: string | null;
          front: string;
          generation_job_id?: string | null;
          id?: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          published_at?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          scenario_id?: string | null;
          status?: Database["public"]["Enums"]["content_status"];
          toxicity_id?: string | null;
          trial_id?: string | null;
          updated_at?: string;
          version?: number;
        };
        Update: {
          back?: string;
          block_id?: string | null;
          created_at?: string;
          deck?: string;
          detail?: string | null;
          drug_id?: string | null;
          front?: string;
          generation_job_id?: string | null;
          id?: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          published_at?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          scenario_id?: string | null;
          status?: Database["public"]["Enums"]["content_status"];
          toxicity_id?: string | null;
          trial_id?: string | null;
          updated_at?: string;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "flashcards_block_id_fkey";
            columns: ["block_id"];
            isOneToOne: false;
            referencedRelation: "blocks";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "flashcards_block_id_fkey";
            columns: ["block_id"];
            isOneToOne: false;
            referencedRelation: "my_competency_stats";
            referencedColumns: ["block_id"];
          },
          {
            foreignKeyName: "flashcards_block_id_fkey";
            columns: ["block_id"];
            isOneToOne: false;
            referencedRelation: "my_weaknesses";
            referencedColumns: ["block_id"];
          },
          {
            foreignKeyName: "flashcards_drug_id_fkey";
            columns: ["drug_id"];
            isOneToOne: false;
            referencedRelation: "drugs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "flashcards_generation_job_id_fkey";
            columns: ["generation_job_id"];
            isOneToOne: false;
            referencedRelation: "generation_jobs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "flashcards_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "flashcards_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "flashcards_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "flashcards_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "flashcards_scenario_id_fkey";
            columns: ["scenario_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["scenario_id"];
          },
          {
            foreignKeyName: "flashcards_scenario_id_fkey";
            columns: ["scenario_id"];
            isOneToOne: false;
            referencedRelation: "scenarios";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "flashcards_toxicity_id_fkey";
            columns: ["toxicity_id"];
            isOneToOne: false;
            referencedRelation: "toxicities";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "flashcards_trial_id_fkey";
            columns: ["trial_id"];
            isOneToOne: false;
            referencedRelation: "trials";
            referencedColumns: ["id"];
          },
        ];
      };
      generation_jobs: {
        Row: {
          cost_usd: number | null;
          created_at: string;
          entity_type: string;
          error: string | null;
          finished_at: string | null;
          id: string;
          items_created: number;
          items_rejected_auto: number;
          model: string;
          prompt_key: string;
          prompt_version: string;
          regenerate_note: string | null;
          regenerate_of: string | null;
          requested_by: string | null;
          scope: NonNullable<Json>;
          source_ids: string[];
          started_at: string | null;
          status: string;
        };
        ComputedFields: never;
        Insert: {
          cost_usd?: number | null;
          created_at?: string;
          entity_type: string;
          error?: string | null;
          finished_at?: string | null;
          id?: string;
          items_created?: number;
          items_rejected_auto?: number;
          model: string;
          prompt_key: string;
          prompt_version: string;
          regenerate_note?: string | null;
          regenerate_of?: string | null;
          requested_by?: string | null;
          scope?: NonNullable<Json>;
          source_ids?: string[];
          started_at?: string | null;
          status?: string;
        };
        Update: {
          cost_usd?: number | null;
          created_at?: string;
          entity_type?: string;
          error?: string | null;
          finished_at?: string | null;
          id?: string;
          items_created?: number;
          items_rejected_auto?: number;
          model?: string;
          prompt_key?: string;
          prompt_version?: string;
          regenerate_note?: string | null;
          regenerate_of?: string | null;
          requested_by?: string | null;
          scope?: NonNullable<Json>;
          source_ids?: string[];
          started_at?: string | null;
          status?: string;
        };
        Relationships: [
          {
            foreignKeyName: "generation_jobs_requested_by_fkey";
            columns: ["requested_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "generation_jobs_requested_by_fkey";
            columns: ["requested_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "generation_jobs_requested_by_fkey";
            columns: ["requested_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "generation_jobs_requested_by_fkey";
            columns: ["requested_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      node_trials: {
        Row: {
          node_id: string;
          trial_id: string;
        };
        ComputedFields: never;
        Insert: {
          node_id: string;
          trial_id: string;
        };
        Update: {
          node_id?: string;
          trial_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "node_trials_node_id_fkey";
            columns: ["node_id"];
            isOneToOne: false;
            referencedRelation: "algorithm_nodes";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "node_trials_trial_id_fkey";
            columns: ["trial_id"];
            isOneToOne: false;
            referencedRelation: "trials";
            referencedColumns: ["id"];
          },
        ];
      };
      pathologies: {
        Row: {
          block_id: string;
          created_at: string;
          description: string | null;
          generation_job_id: string | null;
          id: string;
          name: string;
          origin: Database["public"]["Enums"]["content_origin"];
          published_at: string | null;
          review_note: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          slug: string;
          sort: number;
          status: Database["public"]["Enums"]["content_status"];
          updated_at: string;
          version: number;
        };
        ComputedFields: never;
        Insert: {
          block_id: string;
          created_at?: string;
          description?: string | null;
          generation_job_id?: string | null;
          id?: string;
          name: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          published_at?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          slug: string;
          sort?: number;
          status?: Database["public"]["Enums"]["content_status"];
          updated_at?: string;
          version?: number;
        };
        Update: {
          block_id?: string;
          created_at?: string;
          description?: string | null;
          generation_job_id?: string | null;
          id?: string;
          name?: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          published_at?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          slug?: string;
          sort?: number;
          status?: Database["public"]["Enums"]["content_status"];
          updated_at?: string;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "pathologies_block_id_fkey";
            columns: ["block_id"];
            isOneToOne: false;
            referencedRelation: "blocks";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "pathologies_block_id_fkey";
            columns: ["block_id"];
            isOneToOne: false;
            referencedRelation: "my_competency_stats";
            referencedColumns: ["block_id"];
          },
          {
            foreignKeyName: "pathologies_block_id_fkey";
            columns: ["block_id"];
            isOneToOne: false;
            referencedRelation: "my_weaknesses";
            referencedColumns: ["block_id"];
          },
          {
            foreignKeyName: "pathologies_generation_job_id_fkey";
            columns: ["generation_job_id"];
            isOneToOne: false;
            referencedRelation: "generation_jobs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "pathologies_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "pathologies_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "pathologies_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "pathologies_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      profiles: {
        Row: {
          avatar_url: string | null;
          country: string | null;
          created_at: string;
          declared_role: string;
          default_tier: number;
          display_name: string | null;
          full_name: string | null;
          id: string;
          institution: string | null;
          interest_block_ids: string[];
          linkedin_url: string | null;
          locale: string;
          onboarding_done: boolean;
          orcid: string | null;
          researchgate_url: string | null;
          residency_year: number | null;
          role: Database["public"]["Enums"]["user_role"];
          specialist_verified_at: string | null;
          specialist_verified_by: string | null;
          specialty: string | null;
          updated_at: string;
          x_handle: string | null;
          years_experience: number | null;
        };
        ComputedFields: never;
        Insert: {
          avatar_url?: string | null;
          country?: string | null;
          created_at?: string;
          declared_role?: string;
          default_tier?: number;
          display_name?: string | null;
          full_name?: string | null;
          id: string;
          institution?: string | null;
          interest_block_ids?: string[];
          linkedin_url?: string | null;
          locale?: string;
          onboarding_done?: boolean;
          orcid?: string | null;
          researchgate_url?: string | null;
          residency_year?: number | null;
          role?: Database["public"]["Enums"]["user_role"];
          specialist_verified_at?: string | null;
          specialist_verified_by?: string | null;
          specialty?: string | null;
          updated_at?: string;
          x_handle?: string | null;
          years_experience?: number | null;
        };
        Update: {
          avatar_url?: string | null;
          country?: string | null;
          created_at?: string;
          declared_role?: string;
          default_tier?: number;
          display_name?: string | null;
          full_name?: string | null;
          id?: string;
          institution?: string | null;
          interest_block_ids?: string[];
          linkedin_url?: string | null;
          locale?: string;
          onboarding_done?: boolean;
          orcid?: string | null;
          researchgate_url?: string | null;
          residency_year?: number | null;
          role?: Database["public"]["Enums"]["user_role"];
          specialist_verified_at?: string | null;
          specialist_verified_by?: string | null;
          specialty?: string | null;
          updated_at?: string;
          x_handle?: string | null;
          years_experience?: number | null;
        };
        Relationships: [
          {
            foreignKeyName: "profiles_specialist_verified_by_fkey";
            columns: ["specialist_verified_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profiles_specialist_verified_by_fkey";
            columns: ["specialist_verified_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "profiles_specialist_verified_by_fkey";
            columns: ["specialist_verified_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "profiles_specialist_verified_by_fkey";
            columns: ["specialist_verified_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      question_attempts: {
        Row: {
          created_at: string;
          id: number;
          is_correct: boolean;
          mode: string;
          question_id: string;
          question_version: number;
          selected_letter: string;
          session_id: string | null;
          time_ms: number | null;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          id?: never;
          is_correct: boolean;
          mode?: string;
          question_id: string;
          question_version: number;
          selected_letter: string;
          session_id?: string | null;
          time_ms?: number | null;
          user_id: string;
        };
        Update: {
          created_at?: string;
          id?: never;
          is_correct?: boolean;
          mode?: string;
          question_id?: string;
          question_version?: number;
          selected_letter?: string;
          session_id?: string | null;
          time_ms?: number | null;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "question_attempts_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "blind_review_exceptions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_attempts_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "debates";
            referencedColumns: ["question_id"];
          },
          {
            foreignKeyName: "question_attempts_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "questions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_attempts_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "questions_public";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_attempts_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_attempts_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_attempts_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "question_attempts_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      question_comments: {
        Row: {
          body: string;
          created_at: string;
          doi: string | null;
          hidden: boolean;
          highlighted: boolean;
          id: string;
          parent_id: string | null;
          question_id: string;
          updated_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          body: string;
          created_at?: string;
          doi?: string | null;
          hidden?: boolean;
          highlighted?: boolean;
          id?: string;
          parent_id?: string | null;
          question_id: string;
          updated_at?: string;
          user_id: string;
        };
        Update: {
          body?: string;
          created_at?: string;
          doi?: string | null;
          hidden?: boolean;
          highlighted?: boolean;
          id?: string;
          parent_id?: string | null;
          question_id?: string;
          updated_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "question_comments_parent_id_fkey";
            columns: ["parent_id"];
            isOneToOne: false;
            referencedRelation: "question_comments";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_comments_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "blind_review_exceptions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_comments_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "debates";
            referencedColumns: ["question_id"];
          },
          {
            foreignKeyName: "question_comments_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "questions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_comments_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "questions_public";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_comments_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_comments_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_comments_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "question_comments_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      question_drugs: {
        Row: {
          drug_id: string;
          question_id: string;
        };
        ComputedFields: never;
        Insert: {
          drug_id: string;
          question_id: string;
        };
        Update: {
          drug_id?: string;
          question_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "question_drugs_drug_id_fkey";
            columns: ["drug_id"];
            isOneToOne: false;
            referencedRelation: "drugs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_drugs_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "blind_review_exceptions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_drugs_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "debates";
            referencedColumns: ["question_id"];
          },
          {
            foreignKeyName: "question_drugs_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "questions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_drugs_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "questions_public";
            referencedColumns: ["id"];
          },
        ];
      };
      question_options: {
        Row: {
          body: string;
          explanation: string;
          hint: string | null;
          is_correct: boolean;
          letter: string;
          question_id: string;
        };
        ComputedFields: never;
        Insert: {
          body: string;
          explanation: string;
          hint?: string | null;
          is_correct?: boolean;
          letter: string;
          question_id: string;
        };
        Update: {
          body?: string;
          explanation?: string;
          hint?: string | null;
          is_correct?: boolean;
          letter?: string;
          question_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "question_options_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "blind_review_exceptions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_options_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "debates";
            referencedColumns: ["question_id"];
          },
          {
            foreignKeyName: "question_options_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "questions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_options_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "questions_public";
            referencedColumns: ["id"];
          },
        ];
      };
      question_trials: {
        Row: {
          question_id: string;
          trial_id: string;
        };
        ComputedFields: never;
        Insert: {
          question_id: string;
          trial_id: string;
        };
        Update: {
          question_id?: string;
          trial_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "question_trials_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "blind_review_exceptions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_trials_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "debates";
            referencedColumns: ["question_id"];
          },
          {
            foreignKeyName: "question_trials_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "questions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_trials_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "questions_public";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_trials_trial_id_fkey";
            columns: ["trial_id"];
            isOneToOne: false;
            referencedRelation: "trials";
            referencedColumns: ["id"];
          },
        ];
      };
      questions: {
        Row: {
          chapter_id: string | null;
          competency: Database["public"]["Enums"]["competency"];
          created_at: string;
          difficulty: number;
          disputed: boolean;
          exception_at: string | null;
          exception_reason: string | null;
          generation_job_id: string | null;
          guideline_ref: string | null;
          human_edited_at: string | null;
          id: string;
          is_exception: boolean;
          is_real_case: boolean;
          kind: string;
          origin: Database["public"]["Enums"]["content_origin"];
          publication_mode: Database["public"]["Enums"]["publication_mode"];
          published_at: string | null;
          rationale: string;
          real_case_id: string | null;
          real_outcome: string | null;
          review_note: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          scenario_id: string;
          search_vector: unknown;
          status: Database["public"]["Enums"]["content_status"];
          stem: string;
          tier: number;
          title: string | null;
          updated_at: string;
          version: number;
          vignette: string | null;
          vignette_data: NonNullable<Json>;
        };
        ComputedFields: never;
        Insert: {
          chapter_id?: string | null;
          competency: Database["public"]["Enums"]["competency"];
          created_at?: string;
          difficulty?: number;
          disputed?: boolean;
          exception_at?: string | null;
          exception_reason?: string | null;
          generation_job_id?: string | null;
          guideline_ref?: string | null;
          human_edited_at?: string | null;
          id?: string;
          is_exception?: boolean;
          is_real_case?: boolean;
          kind: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          publication_mode?: Database["public"]["Enums"]["publication_mode"];
          published_at?: string | null;
          rationale: string;
          real_case_id?: string | null;
          real_outcome?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          scenario_id: string;
          search_vector?: never;
          status?: Database["public"]["Enums"]["content_status"];
          stem: string;
          tier: number;
          title?: string | null;
          updated_at?: string;
          version?: number;
          vignette?: string | null;
          vignette_data?: NonNullable<Json>;
        };
        Update: {
          chapter_id?: string | null;
          competency?: Database["public"]["Enums"]["competency"];
          created_at?: string;
          difficulty?: number;
          disputed?: boolean;
          exception_at?: string | null;
          exception_reason?: string | null;
          generation_job_id?: string | null;
          guideline_ref?: string | null;
          human_edited_at?: string | null;
          id?: string;
          is_exception?: boolean;
          is_real_case?: boolean;
          kind?: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          publication_mode?: Database["public"]["Enums"]["publication_mode"];
          published_at?: string | null;
          rationale?: string;
          real_case_id?: string | null;
          real_outcome?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          scenario_id?: string;
          search_vector?: never;
          status?: Database["public"]["Enums"]["content_status"];
          stem?: string;
          tier?: number;
          title?: string | null;
          updated_at?: string;
          version?: number;
          vignette?: string | null;
          vignette_data?: NonNullable<Json>;
        };
        Relationships: [
          {
            foreignKeyName: "questions_chapter_id_fkey";
            columns: ["chapter_id"];
            isOneToOne: false;
            referencedRelation: "route_chapters";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "questions_generation_job_id_fkey";
            columns: ["generation_job_id"];
            isOneToOne: false;
            referencedRelation: "generation_jobs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "questions_real_case_fk";
            columns: ["real_case_id"];
            isOneToOne: false;
            referencedRelation: "real_case_submissions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "questions_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "questions_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "questions_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "questions_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "questions_scenario_id_fkey";
            columns: ["scenario_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["scenario_id"];
          },
          {
            foreignKeyName: "questions_scenario_id_fkey";
            columns: ["scenario_id"];
            isOneToOne: false;
            referencedRelation: "scenarios";
            referencedColumns: ["id"];
          },
        ];
      };
      real_case_submissions: {
        Row: {
          anonymized_ack: boolean;
          created_at: string;
          decision_taken: string;
          hospital_tier: number;
          id: string;
          outcome: string | null;
          question_id: string | null;
          scenario_id: string | null;
          status: string;
          submitted_by: string;
          summary: string;
        };
        ComputedFields: never;
        Insert: {
          anonymized_ack: boolean;
          created_at?: string;
          decision_taken: string;
          hospital_tier: number;
          id?: string;
          outcome?: string | null;
          question_id?: string | null;
          scenario_id?: string | null;
          status?: string;
          submitted_by: string;
          summary: string;
        };
        Update: {
          anonymized_ack?: boolean;
          created_at?: string;
          decision_taken?: string;
          hospital_tier?: number;
          id?: string;
          outcome?: string | null;
          question_id?: string | null;
          scenario_id?: string | null;
          status?: string;
          submitted_by?: string;
          summary?: string;
        };
        Relationships: [
          {
            foreignKeyName: "real_case_submissions_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "blind_review_exceptions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "real_case_submissions_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "debates";
            referencedColumns: ["question_id"];
          },
          {
            foreignKeyName: "real_case_submissions_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "questions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "real_case_submissions_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "questions_public";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "real_case_submissions_scenario_id_fkey";
            columns: ["scenario_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["scenario_id"];
          },
          {
            foreignKeyName: "real_case_submissions_scenario_id_fkey";
            columns: ["scenario_id"];
            isOneToOne: false;
            referencedRelation: "scenarios";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "real_case_submissions_submitted_by_fkey";
            columns: ["submitted_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "real_case_submissions_submitted_by_fkey";
            columns: ["submitted_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "real_case_submissions_submitted_by_fkey";
            columns: ["submitted_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "real_case_submissions_submitted_by_fkey";
            columns: ["submitted_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      regimen_drugs: {
        Row: {
          dose: string;
          drug_id: string;
          regimen_id: string;
          route: string | null;
          schedule: string | null;
          sort: number;
        };
        ComputedFields: never;
        Insert: {
          dose: string;
          drug_id: string;
          regimen_id: string;
          route?: string | null;
          schedule?: string | null;
          sort?: number;
        };
        Update: {
          dose?: string;
          drug_id?: string;
          regimen_id?: string;
          route?: string | null;
          schedule?: string | null;
          sort?: number;
        };
        Relationships: [
          {
            foreignKeyName: "regimen_drugs_drug_id_fkey";
            columns: ["drug_id"];
            isOneToOne: false;
            referencedRelation: "drugs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "regimen_drugs_regimen_id_fkey";
            columns: ["regimen_id"];
            isOneToOne: false;
            referencedRelation: "regimens";
            referencedColumns: ["id"];
          },
        ];
      };
      regimens: {
        Row: {
          created_at: string;
          cycle_length_days: number | null;
          cycles: string | null;
          description: string | null;
          emetogenic_risk: string | null;
          generation_job_id: string | null;
          id: string;
          name: string;
          origin: Database["public"]["Enums"]["content_origin"];
          published_at: string | null;
          review_note: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          status: Database["public"]["Enums"]["content_status"];
          updated_at: string;
          version: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          cycle_length_days?: number | null;
          cycles?: string | null;
          description?: string | null;
          emetogenic_risk?: string | null;
          generation_job_id?: string | null;
          id?: string;
          name: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          published_at?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: Database["public"]["Enums"]["content_status"];
          updated_at?: string;
          version?: number;
        };
        Update: {
          created_at?: string;
          cycle_length_days?: number | null;
          cycles?: string | null;
          description?: string | null;
          emetogenic_risk?: string | null;
          generation_job_id?: string | null;
          id?: string;
          name?: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          published_at?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: Database["public"]["Enums"]["content_status"];
          updated_at?: string;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "regimens_generation_job_id_fkey";
            columns: ["generation_job_id"];
            isOneToOne: false;
            referencedRelation: "generation_jobs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "regimens_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "regimens_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "regimens_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "regimens_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      review_events: {
        Row: {
          actor: string | null;
          actor_type: string;
          created_at: string;
          entity_id: string;
          entity_type: string;
          from_status: Database["public"]["Enums"]["content_status"] | null;
          id: number;
          note: string | null;
          to_status: Database["public"]["Enums"]["content_status"];
          version: number;
        };
        ComputedFields: never;
        Insert: {
          actor?: string | null;
          actor_type?: string;
          created_at?: string;
          entity_id: string;
          entity_type: string;
          from_status?: Database["public"]["Enums"]["content_status"] | null;
          id?: never;
          note?: string | null;
          to_status: Database["public"]["Enums"]["content_status"];
          version: number;
        };
        Update: {
          actor?: string | null;
          actor_type?: string;
          created_at?: string;
          entity_id?: string;
          entity_type?: string;
          from_status?: Database["public"]["Enums"]["content_status"] | null;
          id?: never;
          note?: string | null;
          to_status?: Database["public"]["Enums"]["content_status"];
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "review_events_actor_fkey";
            columns: ["actor"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "review_events_actor_fkey";
            columns: ["actor"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "review_events_actor_fkey";
            columns: ["actor"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "review_events_actor_fkey";
            columns: ["actor"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      route_chapters: {
        Row: {
          created_at: string;
          era: string | null;
          generation_job_id: string | null;
          id: string;
          narrative: string;
          origin: Database["public"]["Enums"]["content_origin"];
          paradigm_shift: string | null;
          position: number;
          published_at: string | null;
          reading_minutes: number | null;
          review_note: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          scenario_id: string;
          status: Database["public"]["Enums"]["content_status"];
          title: string;
          updated_at: string;
          version: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          era?: string | null;
          generation_job_id?: string | null;
          id?: string;
          narrative: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          paradigm_shift?: string | null;
          position: number;
          published_at?: string | null;
          reading_minutes?: number | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          scenario_id: string;
          status?: Database["public"]["Enums"]["content_status"];
          title: string;
          updated_at?: string;
          version?: number;
        };
        Update: {
          created_at?: string;
          era?: string | null;
          generation_job_id?: string | null;
          id?: string;
          narrative?: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          paradigm_shift?: string | null;
          position?: number;
          published_at?: string | null;
          reading_minutes?: number | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          scenario_id?: string;
          status?: Database["public"]["Enums"]["content_status"];
          title?: string;
          updated_at?: string;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "route_chapters_generation_job_id_fkey";
            columns: ["generation_job_id"];
            isOneToOne: false;
            referencedRelation: "generation_jobs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "route_chapters_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "route_chapters_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "route_chapters_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "route_chapters_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "route_chapters_scenario_id_fkey";
            columns: ["scenario_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["scenario_id"];
          },
          {
            foreignKeyName: "route_chapters_scenario_id_fkey";
            columns: ["scenario_id"];
            isOneToOne: false;
            referencedRelation: "scenarios";
            referencedColumns: ["id"];
          },
        ];
      };
      scenarios: {
        Row: {
          created_at: string;
          generation_job_id: string | null;
          id: string;
          name: string;
          origin: Database["public"]["Enums"]["content_origin"];
          pathology_id: string;
          published_at: string | null;
          review_note: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          setting: string | null;
          slug: string;
          sort: number;
          stage: string | null;
          status: Database["public"]["Enums"]["content_status"];
          subtype: string | null;
          summary: string | null;
          updated_at: string;
          version: number;
        };
        ComputedFields: never;
        Insert: {
          created_at?: string;
          generation_job_id?: string | null;
          id?: string;
          name: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          pathology_id: string;
          published_at?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          setting?: string | null;
          slug: string;
          sort?: number;
          stage?: string | null;
          status?: Database["public"]["Enums"]["content_status"];
          subtype?: string | null;
          summary?: string | null;
          updated_at?: string;
          version?: number;
        };
        Update: {
          created_at?: string;
          generation_job_id?: string | null;
          id?: string;
          name?: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          pathology_id?: string;
          published_at?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          setting?: string | null;
          slug?: string;
          sort?: number;
          stage?: string | null;
          status?: Database["public"]["Enums"]["content_status"];
          subtype?: string | null;
          summary?: string | null;
          updated_at?: string;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "scenarios_generation_job_id_fkey";
            columns: ["generation_job_id"];
            isOneToOne: false;
            referencedRelation: "generation_jobs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "scenarios_pathology_id_fkey";
            columns: ["pathology_id"];
            isOneToOne: false;
            referencedRelation: "pathologies";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "scenarios_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "scenarios_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "scenarios_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "scenarios_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      srs_cards: {
        Row: {
          due_at: string;
          ease: number;
          flashcard_id: string;
          interval_days: number;
          lapses: number;
          last_rating: string | null;
          last_review_at: string | null;
          repetitions: number;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          due_at?: string;
          ease?: number;
          flashcard_id: string;
          interval_days?: number;
          lapses?: number;
          last_rating?: string | null;
          last_review_at?: string | null;
          repetitions?: number;
          user_id: string;
        };
        Update: {
          due_at?: string;
          ease?: number;
          flashcard_id?: string;
          interval_days?: number;
          lapses?: number;
          last_rating?: string | null;
          last_review_at?: string | null;
          repetitions?: number;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "srs_cards_flashcard_id_fkey";
            columns: ["flashcard_id"];
            isOneToOne: false;
            referencedRelation: "flashcards";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "srs_cards_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "srs_cards_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "srs_cards_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "srs_cards_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      srs_reviews: {
        Row: {
          flashcard_id: string;
          id: number;
          interval_days: number;
          rating: string;
          reviewed_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          flashcard_id: string;
          id?: never;
          interval_days: number;
          rating: string;
          reviewed_at?: string;
          user_id: string;
        };
        Update: {
          flashcard_id?: string;
          id?: never;
          interval_days?: number;
          rating?: string;
          reviewed_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "srs_reviews_flashcard_id_fkey";
            columns: ["flashcard_id"];
            isOneToOne: false;
            referencedRelation: "flashcards";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "srs_reviews_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "srs_reviews_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "srs_reviews_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "srs_reviews_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      toxicities: {
        Row: {
          category: string;
          created_at: string;
          ctcae_term: string | null;
          generation_job_id: string | null;
          id: string;
          name: string;
          origin: Database["public"]["Enums"]["content_origin"];
          published_at: string | null;
          review_note: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          slug: string;
          status: Database["public"]["Enums"]["content_status"];
          summary: string | null;
          updated_at: string;
          version: number;
        };
        ComputedFields: never;
        Insert: {
          category: string;
          created_at?: string;
          ctcae_term?: string | null;
          generation_job_id?: string | null;
          id?: string;
          name: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          published_at?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          slug: string;
          status?: Database["public"]["Enums"]["content_status"];
          summary?: string | null;
          updated_at?: string;
          version?: number;
        };
        Update: {
          category?: string;
          created_at?: string;
          ctcae_term?: string | null;
          generation_job_id?: string | null;
          id?: string;
          name?: string;
          origin?: Database["public"]["Enums"]["content_origin"];
          published_at?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          slug?: string;
          status?: Database["public"]["Enums"]["content_status"];
          summary?: string | null;
          updated_at?: string;
          version?: number;
        };
        Relationships: [
          {
            foreignKeyName: "toxicities_generation_job_id_fkey";
            columns: ["generation_job_id"];
            isOneToOne: false;
            referencedRelation: "generation_jobs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "toxicities_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "toxicities_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "toxicities_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "toxicities_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      toxicity_grades: {
        Row: {
          definition: string;
          grade: number;
          management: string;
          rescue: string | null;
          resume_rule: string | null;
          toxicity_id: string;
        };
        ComputedFields: never;
        Insert: {
          definition: string;
          grade: number;
          management: string;
          rescue?: string | null;
          resume_rule?: string | null;
          toxicity_id: string;
        };
        Update: {
          definition?: string;
          grade?: number;
          management?: string;
          rescue?: string | null;
          resume_rule?: string | null;
          toxicity_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "toxicity_grades_toxicity_id_fkey";
            columns: ["toxicity_id"];
            isOneToOne: false;
            referencedRelation: "toxicities";
            referencedColumns: ["id"];
          },
        ];
      };
      trial_arms: {
        Row: {
          description: string;
          id: string;
          is_control: boolean;
          label: string;
          regimen_id: string | null;
          sort: number;
          trial_id: string;
        };
        ComputedFields: never;
        Insert: {
          description: string;
          id?: string;
          is_control?: boolean;
          label: string;
          regimen_id?: string | null;
          sort?: number;
          trial_id: string;
        };
        Update: {
          description?: string;
          id?: string;
          is_control?: boolean;
          label?: string;
          regimen_id?: string | null;
          sort?: number;
          trial_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "trial_arms_regimen_id_fkey";
            columns: ["regimen_id"];
            isOneToOne: false;
            referencedRelation: "regimens";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "trial_arms_trial_id_fkey";
            columns: ["trial_id"];
            isOneToOne: false;
            referencedRelation: "trials";
            referencedColumns: ["id"];
          },
        ];
      };
      trials: {
        Row: {
          abstract_snapshot: string | null;
          acronym: string;
          ci_high: number | null;
          ci_level: number;
          ci_low: number | null;
          citation: string | null;
          created_at: string;
          design: string | null;
          doi: string;
          doi_verified: boolean;
          generation_job_id: string | null;
          hr: number | null;
          id: string;
          key_results: string | null;
          n: number | null;
          origin: Database["public"]["Enums"]["content_origin"];
          p_value: string | null;
          phase: string | null;
          pmid: string | null;
          population: string | null;
          practice_change: string | null;
          primary_endpoint: string | null;
          published_at: string | null;
          review_note: string | null;
          reviewed_at: string | null;
          reviewed_by: string | null;
          status: Database["public"]["Enums"]["content_status"];
          title: string;
          updated_at: string;
          version: number;
          year: number;
        };
        ComputedFields: never;
        Insert: {
          abstract_snapshot?: string | null;
          acronym: string;
          ci_high?: number | null;
          ci_level?: number;
          ci_low?: number | null;
          citation?: string | null;
          created_at?: string;
          design?: string | null;
          doi: string;
          doi_verified?: boolean;
          generation_job_id?: string | null;
          hr?: number | null;
          id?: string;
          key_results?: string | null;
          n?: number | null;
          origin?: Database["public"]["Enums"]["content_origin"];
          p_value?: string | null;
          phase?: string | null;
          pmid?: string | null;
          population?: string | null;
          practice_change?: string | null;
          primary_endpoint?: string | null;
          published_at?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: Database["public"]["Enums"]["content_status"];
          title: string;
          updated_at?: string;
          version?: number;
          year: number;
        };
        Update: {
          abstract_snapshot?: string | null;
          acronym?: string;
          ci_high?: number | null;
          ci_level?: number;
          ci_low?: number | null;
          citation?: string | null;
          created_at?: string;
          design?: string | null;
          doi?: string;
          doi_verified?: boolean;
          generation_job_id?: string | null;
          hr?: number | null;
          id?: string;
          key_results?: string | null;
          n?: number | null;
          origin?: Database["public"]["Enums"]["content_origin"];
          p_value?: string | null;
          phase?: string | null;
          pmid?: string | null;
          population?: string | null;
          practice_change?: string | null;
          primary_endpoint?: string | null;
          published_at?: string | null;
          review_note?: string | null;
          reviewed_at?: string | null;
          reviewed_by?: string | null;
          status?: Database["public"]["Enums"]["content_status"];
          title?: string;
          updated_at?: string;
          version?: number;
          year?: number;
        };
        Relationships: [
          {
            foreignKeyName: "trials_generation_job_id_fkey";
            columns: ["generation_job_id"];
            isOneToOne: false;
            referencedRelation: "generation_jobs";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "trials_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "trials_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "trials_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "trials_reviewed_by_fkey";
            columns: ["reviewed_by"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      user_achievements: {
        Row: {
          code: string;
          earned_at: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          code: string;
          earned_at?: string;
          user_id: string;
        };
        Update: {
          code?: string;
          earned_at?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "user_achievements_code_fkey";
            columns: ["code"];
            isOneToOne: false;
            referencedRelation: "achievements";
            referencedColumns: ["code"];
          },
          {
            foreignKeyName: "user_achievements_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "user_achievements_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "user_achievements_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "user_achievements_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      user_stats: {
        Row: {
          current_streak: number;
          guard_passes: number;
          impact_score: number;
          last_active_date: string | null;
          longest_streak: number;
          updated_at: string;
          user_id: string;
          xp_total: number;
        };
        ComputedFields: never;
        Insert: {
          current_streak?: number;
          guard_passes?: number;
          impact_score?: number;
          last_active_date?: string | null;
          longest_streak?: number;
          updated_at?: string;
          user_id: string;
          xp_total?: number;
        };
        Update: {
          current_streak?: number;
          guard_passes?: number;
          impact_score?: number;
          last_active_date?: string | null;
          longest_streak?: number;
          updated_at?: string;
          user_id?: string;
          xp_total?: number;
        };
        Relationships: [
          {
            foreignKeyName: "user_stats_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: true;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "user_stats_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: true;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "user_stats_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: true;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "user_stats_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: true;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      validator_blocks: {
        Row: {
          block_id: string;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          block_id: string;
          user_id: string;
        };
        Update: {
          block_id?: string;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "validator_blocks_block_id_fkey";
            columns: ["block_id"];
            isOneToOne: false;
            referencedRelation: "blocks";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "validator_blocks_block_id_fkey";
            columns: ["block_id"];
            isOneToOne: false;
            referencedRelation: "my_competency_stats";
            referencedColumns: ["block_id"];
          },
          {
            foreignKeyName: "validator_blocks_block_id_fkey";
            columns: ["block_id"];
            isOneToOne: false;
            referencedRelation: "my_weaknesses";
            referencedColumns: ["block_id"];
          },
          {
            foreignKeyName: "validator_blocks_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "validator_blocks_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "validator_blocks_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "validator_blocks_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      verification_checks: {
        Row: {
          check_name: string;
          checked_at: string;
          detail: NonNullable<Json>;
          entity_id: string;
          entity_type: string;
          id: number;
          passed: boolean;
          severity: string;
          version: number;
        };
        ComputedFields: never;
        Insert: {
          check_name: string;
          checked_at?: string;
          detail?: NonNullable<Json>;
          entity_id: string;
          entity_type: string;
          id?: never;
          passed: boolean;
          severity?: string;
          version: number;
        };
        Update: {
          check_name?: string;
          checked_at?: string;
          detail?: NonNullable<Json>;
          entity_id?: string;
          entity_type?: string;
          id?: never;
          passed?: boolean;
          severity?: string;
          version?: number;
        };
        Relationships: [];
      };
      xp_events: {
        Row: {
          amount: number;
          created_at: string;
          id: number;
          reason: string;
          ref_id: string | null;
          ref_type: string | null;
          user_id: string;
        };
        ComputedFields: never;
        Insert: {
          amount: number;
          created_at?: string;
          id?: never;
          reason: string;
          ref_id?: string | null;
          ref_type?: string | null;
          user_id: string;
        };
        Update: {
          amount?: number;
          created_at?: string;
          id?: never;
          reason?: string;
          ref_id?: string | null;
          ref_type?: string | null;
          user_id?: string;
        };
        Relationships: [
          {
            foreignKeyName: "xp_events_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "xp_events_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "xp_events_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "xp_events_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
    };
    Views: {
      blind_review_exceptions: {
        Row: {
          blocking_checks: number | null;
          chapter_id: string | null;
          competency: Database["public"]["Enums"]["competency"];
          difficulty: number;
          exception_at: string | null;
          exception_reason: string | null;
          human_edited_at: string | null;
          id: string;
          is_exception: boolean;
          kind: string;
          review_count: number | null;
          review_note: string | null;
          scenario_id: string;
          status: Database["public"]["Enums"]["content_status"];
          stem: string;
          tier: number;
          title: string | null;
          updated_at: string;
          version: number;
          vignette: string | null;
          vignette_data: NonNullable<Json>;
        };
        ComputedFields: never;
        Insert: {
          blocking_checks?: never;
          chapter_id?: string | null;
          competency?: Database["public"]["Enums"]["competency"] | null;
          difficulty?: number | null;
          exception_at?: string | null;
          exception_reason?: string | null;
          human_edited_at?: string | null;
          id?: string | null;
          is_exception?: boolean | null;
          kind?: string | null;
          review_count?: never;
          review_note?: string | null;
          scenario_id?: string | null;
          status?: Database["public"]["Enums"]["content_status"] | null;
          stem?: string | null;
          tier?: number | null;
          title?: string | null;
          updated_at?: string | null;
          version?: number | null;
          vignette?: string | null;
          vignette_data?: Json | null;
        };
        Update: {
          blocking_checks?: never;
          chapter_id?: string | null;
          competency?: Database["public"]["Enums"]["competency"] | null;
          difficulty?: number | null;
          exception_at?: string | null;
          exception_reason?: string | null;
          human_edited_at?: string | null;
          id?: string | null;
          is_exception?: boolean | null;
          kind?: string | null;
          review_count?: never;
          review_note?: string | null;
          scenario_id?: string | null;
          status?: Database["public"]["Enums"]["content_status"] | null;
          stem?: string | null;
          tier?: number | null;
          title?: string | null;
          updated_at?: string | null;
          version?: number | null;
          vignette?: string | null;
          vignette_data?: Json | null;
        };
        Relationships: [
          {
            foreignKeyName: "questions_chapter_id_fkey";
            columns: ["chapter_id"];
            isOneToOne: false;
            referencedRelation: "route_chapters";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "questions_scenario_id_fkey";
            columns: ["scenario_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["scenario_id"];
          },
          {
            foreignKeyName: "questions_scenario_id_fkey";
            columns: ["scenario_id"];
            isOneToOne: false;
            referencedRelation: "scenarios";
            referencedColumns: ["id"];
          },
        ];
      };
      content_pipeline_summary: {
        Row: {
          entity_type: string | null;
          items: number | null;
          status: Database["public"]["Enums"]["content_status"] | null;
        };
        ComputedFields: never;
        Relationships: [];
      };
      debates: {
        Row: {
          appeal_id: string;
          comments: number | null;
          opened_at: string;
          proposed_letter: string | null;
          question_id: string;
          scenario_id: string;
          title: string | null;
          weight: number;
        };
        ComputedFields: never;
        Relationships: [
          {
            foreignKeyName: "questions_scenario_id_fkey";
            columns: ["scenario_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["scenario_id"];
          },
          {
            foreignKeyName: "questions_scenario_id_fkey";
            columns: ["scenario_id"];
            isOneToOne: false;
            referencedRelation: "scenarios";
            referencedColumns: ["id"];
          },
        ];
      };
      my_competency_stats: {
        Row: {
          accuracy_pct: number | null;
          attempts: number | null;
          block_id: string;
          block_name: string;
          competency: Database["public"]["Enums"]["competency"];
          correct: number | null;
          last_attempt_at: string | null;
          user_id: string;
        };
        ComputedFields: never;
        Relationships: [
          {
            foreignKeyName: "question_attempts_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_attempts_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_attempts_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "question_attempts_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      my_weaknesses: {
        Row: {
          accuracy_pct: number | null;
          attempts: number | null;
          block_id: string;
          block_name: string;
          competency: Database["public"]["Enums"]["competency"];
          correct: number | null;
          last_attempt_at: string | null;
          user_id: string;
        };
        ComputedFields: never;
        Relationships: [
          {
            foreignKeyName: "question_attempts_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_attempts_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "public_profiles";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_attempts_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["user_id"];
          },
          {
            foreignKeyName: "question_attempts_user_id_fkey";
            columns: ["user_id"];
            isOneToOne: false;
            referencedRelation: "specialist_verification_queue";
            referencedColumns: ["id"];
          },
        ];
      };
      public_profiles: {
        Row: {
          academic_level: string | null;
          avatar_url: string | null;
          country: string | null;
          current_streak: number | null;
          id: string;
          impact_score: number | null;
          institution: string | null;
          linkedin_url: string | null;
          name: string | null;
          orcid: string | null;
          researchgate_url: string | null;
          residency_year: number | null;
          role: Database["public"]["Enums"]["user_role"];
          x_handle: string | null;
          xp_total: number | null;
          years_experience: number | null;
        };
        ComputedFields: never;
        Relationships: [];
      };
      question_options_public: {
        Row: {
          body: string;
          hint: string | null;
          letter: string;
          question_id: string;
        };
        ComputedFields: never;
        Relationships: [
          {
            foreignKeyName: "question_options_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "blind_review_exceptions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_options_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "debates";
            referencedColumns: ["question_id"];
          },
          {
            foreignKeyName: "question_options_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "questions";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "question_options_question_id_fkey";
            columns: ["question_id"];
            isOneToOne: false;
            referencedRelation: "questions_public";
            referencedColumns: ["id"];
          },
        ];
      };
      questions_public: {
        Row: {
          chapter_id: string | null;
          competency: Database["public"]["Enums"]["competency"];
          difficulty: number;
          disputed: boolean;
          guideline_ref: string | null;
          id: string;
          is_real_case: boolean;
          kind: string;
          publication_mode: Database["public"]["Enums"]["publication_mode"];
          scenario_id: string;
          stem: string;
          tier: number;
          title: string | null;
          version: number;
          vignette: string | null;
          vignette_data: NonNullable<Json>;
        };
        ComputedFields: never;
        Insert: {
          chapter_id?: string | null;
          competency?: Database["public"]["Enums"]["competency"] | null;
          difficulty?: number | null;
          disputed?: boolean | null;
          guideline_ref?: string | null;
          id?: string | null;
          is_real_case?: boolean | null;
          kind?: string | null;
          publication_mode?:
            Database["public"]["Enums"]["publication_mode"] | null;
          scenario_id?: string | null;
          stem?: string | null;
          tier?: number | null;
          title?: string | null;
          version?: number | null;
          vignette?: string | null;
          vignette_data?: Json | null;
        };
        Update: {
          chapter_id?: string | null;
          competency?: Database["public"]["Enums"]["competency"] | null;
          difficulty?: number | null;
          disputed?: boolean | null;
          guideline_ref?: string | null;
          id?: string | null;
          is_real_case?: boolean | null;
          kind?: string | null;
          publication_mode?:
            Database["public"]["Enums"]["publication_mode"] | null;
          scenario_id?: string | null;
          stem?: string | null;
          tier?: number | null;
          title?: string | null;
          version?: number | null;
          vignette?: string | null;
          vignette_data?: Json | null;
        };
        Relationships: [
          {
            foreignKeyName: "questions_chapter_id_fkey";
            columns: ["chapter_id"];
            isOneToOne: false;
            referencedRelation: "route_chapters";
            referencedColumns: ["id"];
          },
          {
            foreignKeyName: "questions_scenario_id_fkey";
            columns: ["scenario_id"];
            isOneToOne: false;
            referencedRelation: "scenario_progress";
            referencedColumns: ["scenario_id"];
          },
          {
            foreignKeyName: "questions_scenario_id_fkey";
            columns: ["scenario_id"];
            isOneToOne: false;
            referencedRelation: "scenarios";
            referencedColumns: ["id"];
          },
        ];
      };
      review_queue: {
        Row: {
          blocking_checks: number | null;
          entity_label: string;
          entity_sort: number;
          entity_type: string | null;
          id: string | null;
          label: string | null;
          origin: Database["public"]["Enums"]["content_origin"] | null;
          review_note: string | null;
          scenario_id: string | null;
          status: Database["public"]["Enums"]["content_status"] | null;
          updated_at: string | null;
          version: number | null;
          warnings: number | null;
        };
        ComputedFields: never;
        Relationships: [];
      };
      scenario_progress: {
        Row: {
          chapters_done: number | null;
          chapters_total: number | null;
          route_completed: boolean | null;
          scenario_id: string;
          user_id: string;
        };
        ComputedFields: never;
        Relationships: [];
      };
      specialist_verification_queue: {
        Row: {
          country: string | null;
          created_at: string;
          id: string;
          institution: string | null;
          linkedin_url: string | null;
          name: string | null;
          orcid: string | null;
          years_experience: number | null;
        };
        ComputedFields: never;
        Insert: {
          country?: string | null;
          created_at?: string | null;
          id?: string | null;
          institution?: string | null;
          linkedin_url?: string | null;
          name?: never;
          orcid?: string | null;
          years_experience?: number | null;
        };
        Update: {
          country?: string | null;
          created_at?: string | null;
          id?: string | null;
          institution?: string | null;
          linkedin_url?: string | null;
          name?: never;
          orcid?: string | null;
          years_experience?: number | null;
        };
        Relationships: [];
      };
    };
    Functions: {
      academic_level: {
        Args: {
          p_impact: number;
          p_role: Database["public"]["Enums"]["user_role"];
        };
        Returns: string;
      };
      add_impact: {
        Args: { p_points: number; p_user: string };
        Returns: undefined;
      };
      answer_question: {
        Args: {
          p_letter: string;
          p_mode?: string;
          p_question_id: string;
          p_session_id?: string;
          p_time_ms?: number;
        };
        Returns: {
          correct_letter: string;
          is_correct: boolean;
          real_outcome: string;
          xp_awarded: number;
        }[];
      };
      appeal_weight: {
        Args: { p_question: string; p_user: string };
        Returns: number;
      };
      attach_content_workflow: { Args: { tbl: string }; Returns: undefined };
      award_xp: {
        Args: {
          p_amount: number;
          p_reason: string;
          p_ref_id?: string;
          p_ref_type?: string;
          p_user: string;
        };
        Returns: undefined;
      };
      complete_chapter: { Args: { p_chapter_id: string }; Returns: undefined };
      content_payload: { Args: { r: Json }; Returns: Json };
      content_snapshot: { Args: { rec: Json; tbl: string }; Returns: Json };
      current_role_name: {
        Args: Record<PropertyKey, never>;
        Returns: Database["public"]["Enums"]["user_role"];
      };
      dearmor: { Args: { "": string }; Returns: string };
      evaluate_achievements: { Args: { p_user: string }; Returns: undefined };
      fips_mode: { Args: Record<PropertyKey, never>; Returns: boolean };
      gen_random_uuid: { Args: Record<PropertyKey, never>; Returns: string };
      gen_salt: { Args: { "": string }; Returns: string };
      get_question_feedback: { Args: { p_question_id: string }; Returns: Json };
      immutable_array_to_string: {
        Args: { arr: string[]; sep: string };
        Returns: string;
      };
      is_editor: { Args: Record<PropertyKey, never>; Returns: boolean };
      is_reviewer: { Args: Record<PropertyKey, never>; Returns: boolean };
      open_appeal: {
        Args: {
          p_argument: string;
          p_doi: string;
          p_proposed_letter?: string;
          p_question_id: string;
        };
        Returns: string;
      };
      pgp_armor_headers: {
        Args: { "": string };
        Returns: Record<string, unknown>[];
      };
      resolve_appeal: {
        Args: { p_appeal_id: string; p_resolution: string; p_upheld: boolean };
        Returns: undefined;
      };
      review_flashcard: {
        Args: { p_flashcard_id: string; p_rating: string };
        Returns: {
          ease: number;
          interval_days: number;
          next_due: string;
        }[];
      };
      show_limit: { Args: Record<PropertyKey, never>; Returns: number };
      show_trgm: { Args: { "": string }; Returns: string[] };
      study_date: { Args: { ts?: string }; Returns: string };
      support_appeal: {
        Args: { p_appeal_id: string; p_doi?: string; p_note?: string };
        Returns: number;
      };
      touch_streak: { Args: { p_user: string }; Returns: undefined };
    };
    Enums: {
      competency:
        | "treatment_selection"
        | "toxicity_management"
        | "dose_adjustment"
        | "progression_strategy"
        | "diagnosis_staging"
        | "pharmacology";
      content_origin: "ai" | "human" | "community";
      content_status:
        | "draft_ai"
        | "auto_verified"
        | "in_review"
        | "changes_requested"
        | "approved"
        | "published"
        | "rejected"
        | "archived";
      publication_mode: "specialist" | "ai_verified";
      user_role: "resident" | "specialist" | "validator" | "editor" | "admin";
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">;

type DefaultSchema = DatabaseWithoutInternals[Extract<
  keyof Database,
  "public"
>];

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R;
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R;
      }
      ? R
      : never
    : never;

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I;
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I;
      }
      ? I
      : never
    : never;

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    keyof DefaultSchema["Tables"] | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U;
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U;
      }
      ? U
      : never
    : never;

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    keyof DefaultSchema["Enums"] | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never;

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals;
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals;
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never;

export const Constants = {
  public: {
    Enums: {
      competency: [
        "treatment_selection",
        "toxicity_management",
        "dose_adjustment",
        "progression_strategy",
        "diagnosis_staging",
        "pharmacology",
      ],
      content_origin: ["ai", "human", "community"],
      content_status: [
        "draft_ai",
        "auto_verified",
        "in_review",
        "changes_requested",
        "approved",
        "published",
        "rejected",
        "archived",
      ],
      publication_mode: ["specialist", "ai_verified"],
      user_role: ["resident", "specialist", "validator", "editor", "admin"],
    },
  },
} as const;
