import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { configured, getSupabaseCredentials } from "./env";

/** Refreshes the Supabase auth session and protects authenticated routes. */
export async function updateSession(request: NextRequest) {
  let response = NextResponse.next({ request });

  if (!configured) {
    return response;
  }

  const { url, anonKey } = getSupabaseCredentials();

  const supabase = createServerClient(url, anonKey, {
    cookies: {
      getAll() {
        return request.cookies.getAll();
      },
      setAll(cookiesToSet) {
        cookiesToSet.forEach(({ name, value }) =>
          request.cookies.set(name, value),
        );
        response = NextResponse.next({ request });
        cookiesToSet.forEach(({ name, value, options }) =>
          response.cookies.set(name, value, options),
        );
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user && /^\/(dashboard|reset)/.test(request.nextUrl.pathname)) {
    return NextResponse.redirect(new URL("/login", request.url));
  }

  return response;
}
