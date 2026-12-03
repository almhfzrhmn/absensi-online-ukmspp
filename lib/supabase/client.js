import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  const supabaseUrl =
    process.env.NEXT_PUBLIC_SUPABASE_URL
  const supabaseKey =
    process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY
    // Add Exception
    if(!supabaseKey || !supabaseUrl) {
      throw new Error("Supabase Key is missing!");
    }
  return createBrowserClient(supabaseUrl, supabaseKey);
}

export default createClient;