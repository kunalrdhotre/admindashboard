import { supabase } from "@/lib/supabase/server";

export async function POST(req) {
  try {
    const { id } = await req.json();
    const { data, error } = await supabase.from("students").delete().eq("id", id);

    if (error) {
      return new Response(JSON.stringify({ error: error.message }), { status: 400 });
    }

    return new Response(JSON.stringify({ data }), { status: 200 });
  } catch (err) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
}
