/** @type {import('next').NextConfig} */
const nextConfig = {
  reactCompiler: true, // your existing option

  // Add this
  images: {
    domains: ["otnxcajemvfjxemvzjtx.supabase.co"], // <-- your Supabase project domain
  },
};

export default nextConfig;
