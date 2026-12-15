import { createClient } from "@supabase/supabase-js";
import type { Database } from "./types";

// Set these in .env.local (see .env.example). The publishable (anon) key is safe in the
// browser only because every table is locked down with row-level security.
const SUPABASE_URL = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const SUPABASE_PUBLISHABLE_KEY = import.meta.env.VITE_SUPABASE_PUBLISHABLE_KEY as string | undefined;

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_PUBLISHABLE_KEY);

// Without a backend the marketing site and /demo still work; sign-in and client setup
// show a "backend not configured" message instead of crashing.
export const supabase = createClient<Database>(
  SUPABASE_URL || "http://localhost:54321",
  SUPABASE_PUBLISHABLE_KEY || "not-configured",
  {
    auth: {
      storage: typeof window === "undefined" ? undefined : window.localStorage,
      persistSession: true,
      autoRefreshToken: isSupabaseConfigured,
    },
  },
);
