import Link from "next/link";
import { redirect } from "next/navigation";
import { getT, type Key } from "@/lib/i18n";
import { db, configured } from "@/lib/supabase";
import { logout } from "../actions";

export default async function Dashboard() {
  const { t } = await getT();
  if (!configured) return <p className="wrap">{t("demo")}</p>;
  const sb = await db();
  const { data: { user } } = await sb.auth.getUser();
  if (!user) redirect("/login");
  const { data: me } = await sb.from("profiles").select("full_name,category,language").eq("id", user.id).maybeSingle();
  const { data: apps, error } = await sb.from("job_applications").select("id,status,cover_note,jobs(title),profiles(full_name)").order("created_at", { ascending: false });
  return (
    <div className="wrap grid gap-4">
      <h2>{me?.full_name || user.email} {me?.category ? `(${t(me.category as Key)})` : ""}</h2>
      <div className="flex gap-3"><Link className="btn" href="/jobs">{t("jobs")}</Link><Link className="btn" href="/passion-finder">{t("finder")}</Link></div>
      <h2>{t("apps")}</h2>
      {error && <p role="alert">{t("err")}</p>}
      {!apps?.length && <p>{t("empty")}</p>}
      {apps?.map((a) => {
        const r = a as unknown as { jobs: { title: string } | null; profiles: { full_name: string } | null };
        return <p key={a.id} className="rounded-lg bg-mint p-3"><b>{r.jobs?.title}</b><br />{r.profiles?.full_name}: {a.status}<br />{a.cover_note}</p>;
      })}
      <form action={logout}><button className="btn bg-navy">{t("logout")}</button></form>
    </div>
  );
}
