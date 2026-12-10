import { createClient, type SupabaseClient } from '@supabase/supabase-js';

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type SiteItemRow = {
  id: string;
  created_at: string;
  title: string;
  section_label: string;
  description: string;
  price_or_value: string | null;
  image_url: string | null;
  image_alt: string | null;
  video_url?: string | null;
  cta_label: string;
  cta_url: string | null;
};

export type SiteItemInsert = {
  id?: string;
  created_at?: string;
  title: string;
  section_label?: string;
  description: string;
  price_or_value?: string | null;
  image_url?: string | null;
  image_alt?: string | null;
  video_url?: string | null;
  cta_label?: string;
  cta_url?: string | null;
};

export type SiteItemUpdate = Partial<SiteItemInsert>;

export type SiteSettingsRow = {
  id: number;
  updated_at?: string;
  whatsapp_number: string | null;
  whatsapp_default_message: string;
  professional_email: string | null;
  instagram_handle?: string;
  instagram_url?: string;
  location_label?: string;
  socials?: Json;
  identity?: Json;
  projects?: Json;
  publications?: Json;
  skills?: Json;
};

export type SiteSettingsInsert = Partial<SiteSettingsRow> & { id: number };
export type SiteSettingsUpdate = Partial<SiteSettingsRow>;

export type Database = {
  public: {
    Tables: {
      site_items: {
        Row: SiteItemRow;
        Insert: SiteItemInsert;
        Update: SiteItemUpdate;
        Relationships: [];
      };
      site_settings: {
        Row: SiteSettingsRow;
        Insert: SiteSettingsInsert;
        Update: SiteSettingsUpdate;
        Relationships: [];
      };
    };
    Views: {
      [_ in never]: never;
    };
    Functions: {
      [_ in never]: never;
    };
    Enums: {
      [_ in never]: never;
    };
    CompositeTypes: {
      [_ in never]: never;
    };
  };
};

const env = (
  import.meta as unknown as { env?: Record<string, string | undefined> }
).env;

const rawUrl = env?.VITE_SUPABASE_URL;
const rawAnonKey = env?.VITE_SUPABASE_ANON_KEY;

const supabaseUrl = typeof rawUrl === 'string' ? rawUrl.trim() : '';
const supabaseAnonKey = typeof rawAnonKey === 'string' ? rawAnonKey.trim() : '';

export const isSupabaseConfigured: boolean = Boolean(
  supabaseUrl &&
    supabaseAnonKey &&
    /^https?:\/\//i.test(supabaseUrl)
);

/**
 * Cliente Supabase partilhado com fallback seguro (null) caso as variáveis
 * VITE_SUPABASE_URL e VITE_SUPABASE_ANON_KEY ainda não estejam definidas.
 */
export const supabase: SupabaseClient<Database> | null = isSupabaseConfigured
  ? createClient<Database>(supabaseUrl, supabaseAnonKey, {
      auth: {
        persistSession: true,
        autoRefreshToken: true,
        detectSessionInUrl: true,
      },
    })
  : null;
