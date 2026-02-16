import { supabase } from "@/lib/supabase/server";

export async function POST(req) {
  try {
    const student = await req.json();
    const { id, ...updateData } = student;

    const { data, error } = await supabase
      .from("students")
      .update(updateData)
      .eq("id", id);

    if (error) {
      return new Response(JSON.stringify({ error: error.message }), { status: 400 });
    }

    return new Response(JSON.stringify({ data }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
