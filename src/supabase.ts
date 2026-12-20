import { createClient } from "@supabase/supabase-js";

const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;

export const configError = !url || !key ? "Falta VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY en el archivo .env" : null;

export const supabase = createClient(url ?? "http://localhost", key ?? "missing");

export interface Session {
  id: string;
  title: string;
  track: string | null;
  car: string | null;
  created_at: string;
}
