import { NextResponse, type NextRequest } from "next/server";
import type { EmailOtpType } from "@supabase/supabase-js";
import { db, configured } from "@/lib/supabase";

export async function GET(req: NextRequest) {
  if (!configured) {
    return NextResponse.redirect(new URL("/login?m=demo", req.url));
  }

  const code = req.nextUrl.searchParams.get("code");
  const tokenHash = req.nextUrl.searchParams.get("token_hash");
  const type = req.nextUrl.searchParams.get("type") as EmailOtpType | null;
  const next = req.nextUrl.searchParams.get("next") === "/reset" ? "/reset" : "/dashboard";

  const sb = await db();
  let ok = false;

  if (code) {
    const { error } = await sb.auth.exchangeCodeForSession(code);
    ok = !error;
    if (error) console.error("[auth/callback] exchangeCodeForSession:", error.message);
  } else if (tokenHash && type) {
    const { error } = await sb.auth.verifyOtp({ token_hash: tokenHash, type });
    ok = !error;
    if (error) console.error("[auth/callback] verifyOtp:", error.message);
  }

  return NextResponse.redirect(new URL(ok ? next : "/login?m=err", req.url));
}
