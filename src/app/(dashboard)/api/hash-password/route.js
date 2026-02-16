import bcrypt from "bcryptjs";

export async function GET(req) {
  const password = "admin123"; // change to whatever password you want to hash
  const hash = await bcrypt.hash(password, 10);
  return new Response(JSON.stringify({ hash }), {
    status: 200,
    headers: { "Content-Type": "application/json" },
  });
}
