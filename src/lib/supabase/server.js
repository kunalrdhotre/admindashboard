import { createClient } from "@supabase/supabase-js";

// SERVER-SIDE OR CLIENT-SIDE SAFE
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);
