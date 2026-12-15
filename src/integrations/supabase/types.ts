export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "14.5"
  }
  public: {
    Tables: {
      client_invitations: {
        Row: {
          client_company_name: string | null
          client_email: string
          created_at: string
          expires_at: string
          id: string
          invitation_token: string
          provider_id: string
          status: string | null
          updated_at: string
        }
        Insert: {
          client_company_name?: string | null
          client_email: string
          created_at?: string
          expires_at: string
          id?: string
          invitation_token: string
          provider_id: string
          status?: string | null
          updated_at?: string
        }
        Update: {
          client_company_name?: string | null
          client_email?: string
          created_at?: string
          expires_at?: string
          id?: string
          invitation_token?: string
          provider_id?: string
          status?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      client_onboarding: {
        Row: {
          agreement_accepted: boolean | null
          company_details_completed: boolean | null
          completed_steps: number[] | null
          completion_date: string | null
          created_at: string
          current_step: number | null
          customization_completed: boolean | null
          id: string
          initial_setup_completed: boolean | null
          invitation_id: string
          updated_at: string
        }
        Insert: {
          agreement_accepted?: boolean | null
          company_details_completed?: boolean | null
          completed_steps?: number[] | null
          completion_date?: string | null
          created_at?: string
          current_step?: number | null
          customization_completed?: boolean | null
          id?: string
          initial_setup_completed?: boolean | null
          invitation_id: string
          updated_at?: string
        }
        Update: {
          agreement_accepted?: boolean | null
          company_details_completed?: boolean | null
          completed_steps?: number[] | null
          completion_date?: string | null
          created_at?: string
          current_step?: number | null
          customization_completed?: boolean | null
          id?: string
          initial_setup_completed?: boolean | null
          invitation_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_onboarding_invitation_id_fkey"
            columns: ["invitation_id"]
            isOneToOne: true
            referencedRelation: "client_invitations"
            referencedColumns: ["id"]
          },
        ]
      }
      client_profiles: {
        Row: {
          brand_color: string | null
          company_address: string | null
          company_name: string
          company_size: string | null
          contact_email: string
          contact_name: string
          contact_phone: string | null
          created_at: string
          id: string
          industry: string | null
          invitation_id: string
          logo_url: string | null
          updated_at: string
        }
        Insert: {
          brand_color?: string | null
          company_address?: string | null
          company_name: string
          company_size?: string | null
          contact_email: string
          contact_name: string
          contact_phone?: string | null
          created_at?: string
          id?: string
          industry?: string | null
          invitation_id: string
          logo_url?: string | null
          updated_at?: string
        }
        Update: {
          brand_color?: string | null
          company_address?: string | null
          company_name?: string
          company_size?: string | null
          contact_email?: string
          contact_name?: string
          contact_phone?: string | null
          created_at?: string
          id?: string
          industry?: string | null
          invitation_id?: string
          logo_url?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_profiles_invitation_id_fkey"
            columns: ["invitation_id"]
            isOneToOne: true
            referencedRelation: "client_invitations"
            referencedColumns: ["id"]
          },
        ]
      }
      provider_standards: {
        Row: {
          compliance_requirements: Json | null
          created_at: string
          id: string
          industry: string | null
          next_step_templates: Json | null
          onboarding_steps: Json | null
          provider_id: string
          updated_at: string
        }
        Insert: {
          compliance_requirements?: Json | null
          created_at?: string
          id?: string
          industry?: string | null
          next_step_templates?: Json | null
          onboarding_steps?: Json | null
          provider_id: string
          updated_at?: string
        }
        Update: {
          compliance_requirements?: Json | null
          created_at?: string
          id?: string
          industry?: string | null
          next_step_templates?: Json | null
          onboarding_steps?: Json | null
          provider_id?: string
          updated_at?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      complete_setup_step: {
        Args: { p_step: number; p_token: string }
        Returns: undefined
      }
      finish_client_setup: {
        Args: { p_token: string }
        Returns: {
          brand_color: string
          company_name: string
          contact_email: string
          contact_name: string
          industry: string
        }[]
      }
      save_company_details: {
        Args: {
          p_company_address?: string
          p_company_name: string
          p_company_size?: string
          p_contact_email: string
          p_contact_name: string
          p_contact_phone?: string
          p_industry?: string
          p_token: string
        }
        Returns: undefined
      }
      save_portal_customization: {
        Args: { p_brand_color: string; p_logo_url?: string; p_token: string }
        Returns: undefined
      }
      start_client_setup: {
        Args: { p_token: string }
        Returns: {
          client_company_name: string
          client_email: string
          expires_at: string
          status: string
        }[]
      }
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
  T extends keyof (DefaultSchema["Tables"] & DefaultSchema["Views"]),
> = (DefaultSchema["Tables"] & DefaultSchema["Views"])[T] extends { Row: infer R } ? R : never

export type TablesInsert<T extends keyof DefaultSchema["Tables"]> =
  DefaultSchema["Tables"][T] extends { Insert: infer I } ? I : never

export type TablesUpdate<T extends keyof DefaultSchema["Tables"]> =
  DefaultSchema["Tables"][T] extends { Update: infer U } ? U : never
