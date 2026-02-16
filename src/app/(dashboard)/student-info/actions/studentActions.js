import { supabase } from "@/lib/supabase/server";

export async function getStudents() {
  const { data, error } = await supabase.from("students").select("*").order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}
