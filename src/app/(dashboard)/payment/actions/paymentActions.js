import { supabase } from "@/lib/supabase/server";

// Fetch all students (for payment page)
export async function getPayments() {
  const { data, error } = await supabase
    .from("students")
    .select("*")
    .order("due_date", { ascending: true });

  if (error) throw error;
  return data;
}

// Update payment status (cycle)
export async function updatePaymentStatus(id) {
  const { data, error } = await supabase
    .from("students")
    .select("status")
    .eq("id", id)
    .single();

  if (error) throw error;

  let newStatus = data.status;
  if (data.status === "Not Paid") newStatus = "Half Paid";
  else if (data.status === "Half Paid") newStatus = "Paid";

  const { error: updateError } = await supabase
    .from("students")
    .update({ status: newStatus })
    .eq("id", id);

  if (updateError) throw updateError;

  return newStatus;
}
