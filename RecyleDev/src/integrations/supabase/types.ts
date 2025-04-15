export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  public: {
    Tables: {
      cart_items: {
        Row: {
          added_at: string | null
          eco_points_price: number | null
          id: string
          image: string | null
          name: string
          price: number
          product_id: number
          quantity: number
          user_id: string
        }
        Insert: {
          added_at?: string | null
          eco_points_price?: number | null
          id?: string
          image?: string | null
          name: string
          price?: number
          product_id: number
          quantity?: number
          user_id: string
        }
        Update: {
          added_at?: string | null
          eco_points_price?: number | null
          id?: string
          image?: string | null
          name?: string
          price?: number
          product_id?: number
          quantity?: number
          user_id?: string
        }
        Relationships: []
      }
      order_items: {
        Row: {
          eco_points_price: number | null
          id: string
          image: string | null
          name: string
          order_id: string
          price: number
          product_id: number
          quantity: number
        }
        Insert: {
          eco_points_price?: number | null
          id?: string
          image?: string | null
          name: string
          order_id: string
          price?: number
          product_id: number
          quantity?: number
        }
        Update: {
          eco_points_price?: number | null
          id?: string
          image?: string | null
          name?: string
          order_id?: string
          price?: number
          product_id?: number
          quantity?: number
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          created_at: string | null
          eco_points_used: number | null
          id: string
          payment_method: string
          shipping_address: Json | null
          status: string
          subtotal: number | null
          updated_at: string | null
          user_id: string
        }
        Insert: {
          created_at?: string | null
          eco_points_used?: number | null
          id?: string
          payment_method: string
          shipping_address?: Json | null
          status: string
          subtotal?: number | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          created_at?: string | null
          eco_points_used?: number | null
          id?: string
          payment_method?: string
          shipping_address?: Json | null
          status?: string
          subtotal?: number | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: []
      }
      recycling_history: {
        Row: {
          created_at: string | null
          date: string | null
          id: string
          image_url: string | null
          plastic_type: string
          recyclable: boolean
          user_id: string
        }
        Insert: {
          created_at?: string | null
          date?: string | null
          id?: string
          image_url?: string | null
          plastic_type: string
          recyclable?: boolean
          user_id: string
        }
        Update: {
          created_at?: string | null
          date?: string | null
          id?: string
          image_url?: string | null
          plastic_type?: string
          recyclable?: boolean
          user_id?: string
        }
        Relationships: []
      }
      users: {
        Row: {
          availablecoupons: number | null
          badges: Json | null
          co2saved: number | null
          created_at: string | null
          darkmode: boolean | null
          displayname: string | null
          ecopoints: number | null
          email: string | null
          id: string
          notifications: boolean | null
          photourl: string | null
          totalitemsrecycled: number | null
          updated_at: string | null
          weeklygoal: number | null
          weeklyitems: number | null
        }
        Insert: {
          availablecoupons?: number | null
          badges?: Json | null
          co2saved?: number | null
          created_at?: string | null
          darkmode?: boolean | null
          displayname?: string | null
          ecopoints?: number | null
          email?: string | null
          id: string
          notifications?: boolean | null
          photourl?: string | null
          totalitemsrecycled?: number | null
          updated_at?: string | null
          weeklygoal?: number | null
          weeklyitems?: number | null
        }
        Update: {
          availablecoupons?: number | null
          badges?: Json | null
          co2saved?: number | null
          created_at?: string | null
          darkmode?: boolean | null
          displayname?: string | null
          ecopoints?: number | null
          email?: string | null
          id?: string
          notifications?: boolean | null
          photourl?: string | null
          totalitemsrecycled?: number | null
          updated_at?: string | null
          weeklygoal?: number | null
          weeklyitems?: number | null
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

type DefaultSchema = Database[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? (Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      Database[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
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
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof Database },
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
> = DefaultSchemaTableNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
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
    | { schema: keyof Database },
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
> = DefaultSchemaEnumNameOrOptions extends { schema: keyof Database }
  ? Database[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof Database },
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof Database
  }
    ? keyof Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends { schema: keyof Database }
  ? Database[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const