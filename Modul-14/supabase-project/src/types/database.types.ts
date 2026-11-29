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
    PostgrestVersion: "14.18"
  }
  public: {
    Tables: {
      Car: {
        Row: {
          color: string | null
          created_at: string
          id: number
          model: string | null
          "user-id": number | null
          year: number | null
        }
        Insert: {
          color?: string | null
          created_at?: string
          id?: number
          model?: string | null
          "user-id"?: number | null
          year?: number | null
        }
        Update: {
          color?: string | null
          created_at?: string
          id?: number
          model?: string | null
          "user-id"?: number | null
          year?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "Car_user-id_fkey"
            columns: ["user-id"]
            isOneToOne: false
            referencedRelation: "User"
            referencedColumns: ["id"]
          },
        ]
      }
      Kurs: {
        Row: {
          created_at: string
          kursnr: number
          lehrer: number | null
          name: string | null
        }
        Insert: {
          created_at?: string
          kursnr?: number
          lehrer?: number | null
          name?: string | null
        }
        Update: {
          created_at?: string
          kursnr?: number
          lehrer?: number | null
          name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "Kurs_lehrer_fkey"
            columns: ["lehrer"]
            isOneToOne: false
            referencedRelation: "Lehrer"
            referencedColumns: ["id"]
          },
        ]
      }
      Lehrer: {
        Row: {
          created_at: string
          id: number
          nachname: string | null
          vorname: string | null
        }
        Insert: {
          created_at?: string
          id?: number
          nachname?: string | null
          vorname?: string | null
        }
        Update: {
          created_at?: string
          id?: number
          nachname?: string | null
          vorname?: string | null
        }
        Relationships: []
      }
      products: {
        Row: {
          category: string
          created_at: string
          id: number
          name: string
          price: number
        }
        Insert: {
          category: string
          created_at?: string
          id?: number
          name: string
          price: number
        }
        Update: {
          category?: string
          created_at?: string
          id?: number
          name?: string
          price?: number
        }
        Relationships: [
          {
            foreignKeyName: "products_category_fkey"
            columns: ["category"]
            isOneToOne: false
            referencedRelation: "test-demo"
            referencedColumns: ["category"]
          },
        ]
      }
      Schüler: {
        Row: {
          created_at: string
          nachname: string | null
          schülernr: number
          vorname: string | null
        }
        Insert: {
          created_at?: string
          nachname?: string | null
          schülernr?: number
          vorname?: string | null
        }
        Update: {
          created_at?: string
          nachname?: string | null
          schülernr?: number
          vorname?: string | null
        }
        Relationships: []
      }
      Schüler_Kurs: {
        Row: {
          created_at: string
          kursnr: number
          note: number | null
          schülernr: number
        }
        Insert: {
          created_at?: string
          kursnr?: number
          note?: number | null
          schülernr?: number
        }
        Update: {
          created_at?: string
          kursnr?: number
          note?: number | null
          schülernr?: number
        }
        Relationships: [
          {
            foreignKeyName: "Schüler_Kurs_kursnr_fkey"
            columns: ["kursnr"]
            isOneToOne: false
            referencedRelation: "Kurs"
            referencedColumns: ["kursnr"]
          },
          {
            foreignKeyName: "Schüler_Kurs_schülernr_fkey"
            columns: ["schülernr"]
            isOneToOne: false
            referencedRelation: "Schüler"
            referencedColumns: ["schülernr"]
          },
        ]
      }
      "test-demo": {
        Row: {
          age: number | null
          category: string | null
          created_at: string
          id: number
          name: string
          TestArray: Json[] | null
          TestObject: Json | null
        }
        Insert: {
          age?: number | null
          category?: string | null
          created_at?: string
          id?: number
          name: string
          TestArray?: Json[] | null
          TestObject?: Json | null
        }
        Update: {
          age?: number | null
          category?: string | null
          created_at?: string
          id?: number
          name?: string
          TestArray?: Json[] | null
          TestObject?: Json | null
        }
        Relationships: []
      }
      User: {
        Row: {
          created_at: string
          id: number
          Name: string | null
        }
        Insert: {
          created_at?: string
          id?: number
          Name?: string | null
        }
        Update: {
          created_at?: string
          id?: number
          Name?: string | null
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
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
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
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
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
