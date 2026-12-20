import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { getSupabaseCredentials } from "./env";

/** Creates a Supabase client bound to Next.js request cookies for server usage. */
export async function createClient() {
  const { url, anonKey } = getSupabaseCredentials();
  const cookieStore = await cookies();

  return createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return cookieStore.getAll();
      },
      setAll(cookiesToSet) {
        try {
          cookiesToSet.forEach(({ name, value, options }) =>
            cookieStore.set(name, value, options),
          );
        } catch {
          // Read-only in Server Components; middleware handles session refresh.
        }
      },
    },
  });
}
