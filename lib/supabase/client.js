import { createBrowserClient } from "@supabase/ssr";

export function createClient() {
  const supabaseUrl =
    process.env.PUBLIC_SUPABASE_URL
  const supabaseKey =
    process.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY
  return createBrowserClient(supabaseUrl, supabaseKey);
}
export default createClient;