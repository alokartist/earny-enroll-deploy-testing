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
      customers: {
        Row: {
          created_at: string
          email: string
          has_used_referral: boolean
          id: string
          name: string
          phone: string
          referred_by: string | null
          selected_plan: Database["public"]["Enums"]["plan_type"]
          updated_at: string
          user_id: string | null
        }
        Insert: {
          created_at?: string
          email: string
          has_used_referral?: boolean
          id?: string
          name: string
          phone: string
          referred_by?: string | null
          selected_plan: Database["public"]["Enums"]["plan_type"]
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          has_used_referral?: boolean
          id?: string
          name?: string
          phone?: string
          referred_by?: string | null
          selected_plan?: Database["public"]["Enums"]["plan_type"]
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      enrollment_payments: {
        Row: {
          amount: number
          created_at: string
          enrollment_id: string
          id: string
          status: Database["public"]["Enums"]["payment_status"]
          utr_number: string
          verified_at: string | null
        }
        Insert: {
          amount: number
          created_at?: string
          enrollment_id: string
          id?: string
          status?: Database["public"]["Enums"]["payment_status"]
          utr_number: string
          verified_at?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          enrollment_id?: string
          id?: string
          status?: Database["public"]["Enums"]["payment_status"]
          utr_number?: string
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "enrollment_payments_enrollment_id_fkey"
            columns: ["enrollment_id"]
            isOneToOne: false
            referencedRelation: "enrollments"
            referencedColumns: ["id"]
          },
        ]
      }
      enrollments: {
        Row: {
          address: string
          college: string
          created_at: string
          duration: Database["public"]["Enums"]["course_duration"]
          email: string
          id: string
          name: string
          original_price: number
          phone: string
          pincode: string
          price: number
          role_count: Database["public"]["Enums"]["enrollment_role"]
          state: string
          updated_at: string
        }
        Insert: {
          address: string
          college: string
          created_at?: string
          duration: Database["public"]["Enums"]["course_duration"]
          email: string
          id?: string
          name: string
          original_price: number
          phone: string
          pincode: string
          price: number
          role_count: Database["public"]["Enums"]["enrollment_role"]
          state: string
          updated_at?: string
        }
        Update: {
          address?: string
          college?: string
          created_at?: string
          duration?: Database["public"]["Enums"]["course_duration"]
          email?: string
          id?: string
          name?: string
          original_price?: number
          phone?: string
          pincode?: string
          price?: number
          role_count?: Database["public"]["Enums"]["enrollment_role"]
          state?: string
          updated_at?: string
        }
        Relationships: []
      }
      payments: {
        Row: {
          amount: number
          created_at: string
          customer_id: string
          id: string
          plan: Database["public"]["Enums"]["plan_type"]
          referral_applied: boolean
          status: Database["public"]["Enums"]["payment_status"]
          utr_number: string
          verified_at: string | null
        }
        Insert: {
          amount: number
          created_at?: string
          customer_id: string
          id?: string
          plan: Database["public"]["Enums"]["plan_type"]
          referral_applied?: boolean
          status?: Database["public"]["Enums"]["payment_status"]
          utr_number: string
          verified_at?: string | null
        }
        Update: {
          amount?: number
          created_at?: string
          customer_id?: string
          id?: string
          plan?: Database["public"]["Enums"]["plan_type"]
          referral_applied?: boolean
          status?: Database["public"]["Enums"]["payment_status"]
          utr_number?: string
          verified_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "payments_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: false
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string
          display_name: string | null
          id: string
          updated_at: string
          user_id: string
        }
        Insert: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          avatar_url?: string | null
          created_at?: string
          display_name?: string | null
          id?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      referral_codes: {
        Row: {
          code: string
          created_at: string
          customer_id: string
          id: string
          max_referrals: number
          total_referrals: number
        }
        Insert: {
          code: string
          created_at?: string
          customer_id: string
          id?: string
          max_referrals?: number
          total_referrals?: number
        }
        Update: {
          code?: string
          created_at?: string
          customer_id?: string
          id?: string
          max_referrals?: number
          total_referrals?: number
        }
        Relationships: [
          {
            foreignKeyName: "referral_codes_customer_id_fkey"
            columns: ["customer_id"]
            isOneToOne: true
            referencedRelation: "customers"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      course_duration: "2-months" | "3-months"
      enrollment_role: "1-role" | "3-roles"
      payment_status: "pending" | "verified" | "failed" | "none"
      plan_type: "1-role" | "3-roles"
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
  public: {
    Enums: {
      course_duration: ["2-months", "3-months"],
      enrollment_role: ["1-role", "3-roles"],
      payment_status: ["pending", "verified", "failed", "none"],
      plan_type: ["1-role", "3-roles"],
    },
  },
} as const
