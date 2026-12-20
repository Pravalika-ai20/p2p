import { createBrowserClient } from "@supabase/ssr";
import { getSupabaseCredentials } from "./env";

/** Creates a Supabase client for use in browser ("use client") components. */
export function createClient() {
  const { url, anonKey } = getSupabaseCredentials();
  return createBrowserClient(url, anonKey);
}
