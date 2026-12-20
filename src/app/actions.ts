"use server";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import { db, configured } from "@/lib/supabase";

export type RegisterState = {
  status: "idle" | "check" | "error" | "missingConfig" | "passwordMin" | "alreadyExists";
  message?: string;
};

const categories = ["student", "women", "farmer", "graduate", "unemployed", "freelancer", "skilled", "entrepreneur"] as const;
const langs = ["en", "te", "hi"] as const;
const text = (f: FormData, k: string, max = 200) => String(f.get(k) ?? "").trim().slice(0, max);
async function getSiteUrl() {
  const configuredSite = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (configuredSite) return configuredSite.replace(/\/$/, "");
  const h = await headers();
  const host = h.get("x-forwarded-host") ?? h.get("host");
  const proto = h.get("x-forwarded-proto") ?? "http";
  return host ? `${proto}://${host}` : "http://localhost:3000";
}
async function client(back: string) {
  if (!configured) redirect(`${back}?m=demo`);
  return db();
}

export async function setLang(f: FormData) {
  const v = text(f, "lang");
  if (["en", "te", "hi"].includes(v)) (await cookies()).set("lang", v, { maxAge: 31536000, path: "/" });
}
const toLang = (v: FormDataEntryValue | null) => { const d = new FormData(); d.set("lang", String(v ?? "en")); return d; };
export async function register(_prev: RegisterState, f: FormData): Promise<RegisterState> {
  if (!configured) {
    console.error("[auth/register] Supabase environment variables are missing in .env.local");
    return { status: "missingConfig" };
  }
  const fullName = text(f, "name", 80);
  const email = text(f, "email");
  const password = String(f.get("password") ?? "");
  if (!fullName || !email || password.length < 8) {
    return { status: password.length < 8 ? "passwordMin" : "error" };
  }
  const rawCategory = text(f, "category");
  const category = (categories as readonly string[]).includes(rawCategory) ? rawCategory : "student";
  const rawLang = text(f, "language");
  const language = (langs as readonly string[]).includes(rawLang) ? rawLang : "en";

  const sb = await db();
  const origin = await getSiteUrl();
  const { data, error } = await sb.auth.signUp({
    email,
    password,
    options: {
      emailRedirectTo: `${origin}/auth/callback`,
      data: { full_name: fullName, category, language },
    },
  });

  await setLang(toLang(language));

  if (error) {
    console.error("[auth/register] Supabase signUp error:", error.message);
    return { status: "error", message: error.message };
  }

  if (data.user && Array.isArray(data.user.identities) && data.user.identities.length === 0) {
    return { status: "alreadyExists" };
  }

  if (data.session) {
    redirect("/dashboard");
  }

  return { status: "check", message: email };
}
export async function login(f: FormData) {
  const sb = await client("/login");
  const { error } = await sb.auth.signInWithPassword({ email: text(f, "email"), password: String(f.get("password") ?? "") });
  redirect(error ? "/login?m=err" : "/dashboard");
}
export async function forgot(f: FormData) {
  const sb = await client("/login");
  const origin = await getSiteUrl();
  await sb.auth.resetPasswordForEmail(text(f, "email"), { redirectTo: `${origin}/auth/callback?next=/reset` });
  redirect("/login?m=check");
}
export async function reset(f: FormData) {
  const sb = await client("/reset");
  const password = String(f.get("password") ?? "");
  const ok = password.length >= 8 && !(await sb.auth.updateUser({ password })).error;
  redirect(ok ? "/dashboard" : "/reset?m=err");
}
export async function logout() {
  const sb = await client("/");
  await sb.auth.signOut();
  redirect("/");
}
export async function apply(f: FormData) {
  const sb = await client("/jobs");
  if (!(await sb.auth.getUser()).data.user) redirect("/login");
  const { error } = await sb.from("job_applications").insert({ job_id: text(f, "job_id"), cover_note: text(f, "note", 2000) });
  redirect(`/jobs?m=${error ? "err" : "ok"}`);
}
export async function postJob(f: FormData) {
  const sb = await client("/jobs");
  if (!(await sb.auth.getUser()).data.user) redirect("/login");
  const { error } = await sb.from("jobs").insert({ title: text(f, "title", 120), description: text(f, "description", 4000), location: text(f, "location"), salary: text(f, "salary") });
  redirect(`/jobs?m=${error ? "err" : "ok"}`);
}
