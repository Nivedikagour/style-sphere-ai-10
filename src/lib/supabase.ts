import { createClient } from "@supabase/supabase-js";
import type { Database } from "./database.types";

/**
 * Your Supabase project. The URL and the publishable (anon) key are PUBLIC
 * values — they are safe to keep in the client bundle. RLS protects the data.
 * The secret / service-role key must never appear here.
 */
export const SUPABASE_URL = "https://dnypjejczhvzjkbjbzfv.supabase.co";

export const SUPABASE_PUBLISHABLE_KEY =
  (import.meta.env["VITE_SUPABASE_PUBLISHABLE_KEY"] as string | undefined) ??
  "sb_publishable_Cx9u8oxKYTelhdUnauBasw_scMR36DI";

export const isSupabaseConfigured =
  SUPABASE_PUBLISHABLE_KEY !== "PASTE_YOUR_PUBLISHABLE_KEY_HERE" &&
  SUPABASE_PUBLISHABLE_KEY.length > 0;

export const supabase = createClient<Database>(SUPABASE_URL, SUPABASE_PUBLISHABLE_KEY, {
  auth: {
    persistSession: true,
    autoRefreshToken: true,
    detectSessionInUrl: true,
  },
});
