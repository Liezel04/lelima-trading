import { createClient } from "@supabase/supabase-js";

// Public Supabase project credentials loaded from environment variables
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

// Shared Supabase client for database queries and owner authentication
export const supabase = createClient(supabaseUrl, supabaseAnonKey);
