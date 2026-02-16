import { supabaseAdmin } from "@/lib/supabase/server";

// Fetch all students
export async function getStudents() {
  const { data, error } = await supabaseAdmin
    .from("students")
    .select("*")
    .order("created_at", { ascending: false });
  if (error) throw error;
  return data;
}

// Add a student
export async function addStudent(student) {
  const { error } = await supabaseAdmin.from("students").insert([student]);
  if (error) throw error;
}

// Delete a student
export async function deleteStudent(id) {
  const { error } = await supabaseAdmin.from("students").delete().eq("id", id);
  if (error) throw error;
}
