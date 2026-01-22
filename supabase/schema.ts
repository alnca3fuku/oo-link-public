export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  graphql_public: {
    Tables: {
      [_ in never]: never
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      graphql: {
        Args: {
          extensions?: Json
          operationName?: string
          query?: string
          variables?: Json
        }
        Returns: Json
      }
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
  public: {
    Tables: {
      chat_apps: {
        Row: {
          created_at: string
          created_by: string | null
          description: string | null
          id: number
          is_public: boolean
          name: string
          prompt_persona: string
          prompt_template: string
          sort: number
          updated_at: string
        }
        Insert: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: number
          is_public?: boolean
          name: string
          prompt_persona: string
          prompt_template: string
          sort: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: number
          is_public?: boolean
          name?: string
          prompt_persona?: string
          prompt_template?: string
          sort?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_apps_created_by_fkey"
            columns: ["created_by"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_histories: {
        Row: {
          chat_app_id: number | null
          created_at: string
          id: string
          label: string
          updated_at: string
          user_id: string
        }
        Insert: {
          chat_app_id?: number | null
          created_at?: string
          id?: string
          label: string
          updated_at?: string
          user_id: string
        }
        Update: {
          chat_app_id?: number | null
          created_at?: string
          id?: string
          label?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_histories_chat_app_id_fkey"
            columns: ["chat_app_id"]
            isOneToOne: false
            referencedRelation: "chat_apps"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_histories_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      chat_history_messages: {
        Row: {
          content: string | null
          created_at: string
          finish_reason: string | null
          full_content: string | null
          history_id: string
          id: string
          io_type: string
          model_id: number | null
          model_name: string | null
          updated_at: string
          usage_metadata: Json
        }
        Insert: {
          content?: string | null
          created_at?: string
          finish_reason?: string | null
          full_content?: string | null
          history_id: string
          id?: string
          io_type: string
          model_id?: number | null
          model_name?: string | null
          updated_at?: string
          usage_metadata?: Json
        }
        Update: {
          content?: string | null
          created_at?: string
          finish_reason?: string | null
          full_content?: string | null
          history_id?: string
          id?: string
          io_type?: string
          model_id?: number | null
          model_name?: string | null
          updated_at?: string
          usage_metadata?: Json
        }
        Relationships: [
          {
            foreignKeyName: "chat_history_messages_history_id_fkey"
            columns: ["history_id"]
            isOneToOne: false
            referencedRelation: "chat_histories"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_history_messages_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "gen_ai_models"
            referencedColumns: ["id"]
          },
        ]
      }
      gen_ai_model_settings: {
        Row: {
          created_at: string
          description: string | null
          id: number
          model_id: number | null
          name: string
          oai_is_reasoning: boolean | null
          oai_max_completion_tokens: number | null
          oai_reasoning_effort: string | null
          oai_reasoning_summary: string | null
          oai_verbosity: string | null
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: number
          model_id?: number | null
          name: string
          oai_is_reasoning?: boolean | null
          oai_max_completion_tokens?: number | null
          oai_reasoning_effort?: string | null
          oai_reasoning_summary?: string | null
          oai_verbosity?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: number
          model_id?: number | null
          name?: string
          oai_is_reasoning?: boolean | null
          oai_max_completion_tokens?: number | null
          oai_reasoning_effort?: string | null
          oai_reasoning_summary?: string | null
          oai_verbosity?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "gen_ai_model_settings_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "gen_ai_models"
            referencedColumns: ["id"]
          },
        ]
      }
      gen_ai_models: {
        Row: {
          created_at: string
          description: string | null
          id: number
          name: string
          service_name: string
          sort: number
          tool: Json
          updated_at: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          id?: number
          name: string
          service_name: string
          sort: number
          tool?: Json
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: number
          name?: string
          service_name?: string
          sort?: number
          tool?: Json
          updated_at?: string
        }
        Relationships: []
      }
      memos: {
        Row: {
          content: string
          created_at: string
          id: number
          note_id: number
          sort: number
          updated_at: string
        }
        Insert: {
          content: string
          created_at?: string
          id?: number
          note_id: number
          sort?: number
          updated_at?: string
        }
        Update: {
          content?: string
          created_at?: string
          id?: number
          note_id?: number
          sort?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "memos_note_id_fkey"
            columns: ["note_id"]
            isOneToOne: false
            referencedRelation: "notes"
            referencedColumns: ["id"]
          },
        ]
      }
      notes: {
        Row: {
          created_at: string
          id: number
          title: string
          updated_at: string
          user_id: string
        }
        Insert: {
          created_at?: string
          id?: number
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          created_at?: string
          id?: number
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notes_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          created_at: string
          display_name: string
          id: string
          is_admin: boolean
          updated_at: string
        }
        Insert: {
          created_at?: string
          display_name: string
          id: string
          is_admin?: boolean
          updated_at?: string
        }
        Update: {
          created_at?: string
          display_name?: string
          id?: string
          is_admin?: boolean
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  graphql_public: {
    Enums: {},
  },
  public: {
    Enums: {},
  },
} as const

