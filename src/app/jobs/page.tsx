import { getT } from "@/lib/i18n";
import { db, configured } from "@/lib/supabase";
import { apply, postJob } from "../actions";

type Job = { id: string; title: string; description: string; location: string | null; salary: string | null };
const demo: Job[] = [
  { id: "1", title: "Tailoring assistant", description: "Stitching and alterations", location: "Warangal", salary: "₹10,000–14,000" },
  { id: "2", title: "Data entry operator", description: "Typing, spreadsheets", location: "Hyderabad", salary: "₹14,000–18,000" },
];

export default async function Jobs({ searchParams }: { searchParams: Promise<{ q?: string; m?: string }> }) {
  const { t } = await getT();
  const { q = "", m } = await searchParams;
  let jobs = demo.filter((j) => j.title.toLowerCase().includes(q.toLowerCase()));
  let employer = false, failed = false;
  if (configured) {
    const sb = await db();
    const res = await sb.from("jobs").select("id,title,description,location,salary").eq("status", "open")
      .ilike("title", `%${q.replace(/[%_\\]/g, "")}%`).order("created_at", { ascending: false }).limit(50);
    jobs = res.data ?? []; failed = !!res.error;
    const { data: { user } } = await sb.auth.getUser();
    if (user) {
      const { data } = await sb.from("user_roles").select("role").eq("user_id", user.id).eq("role", "employer").maybeSingle();
      employer = !!data;
    }
  }
  return (
    <div className="wrap grid gap-5">
      <h2>{t("jobs")}</h2>
      {!configured && <p className="bg-mint p-3">{t("demo")}</p>}
      {(m === "ok" || m === "err") && <p role="status">{t(m)}</p>}
      <form className="flex gap-2"><input name="q" defaultValue={q} aria-label={t("search")} /><button className="btn">{t("search")}</button></form>
      {failed && <p role="alert">{t("err")}</p>}
      {!failed && !jobs.length && <p>{t("empty")}</p>}
      {jobs.map((j) => (
        <article key={j.id} className="rounded-lg border border-slate-200 p-4">
          <h3 className="text-lg font-bold">{j.title}</h3>
          <p>{j.description}</p><p className="text-leaf">{j.location} {j.salary}</p>
          {configured && <form action={apply} className="mt-3 flex gap-2"><input type="hidden" name="job_id" value={j.id} /><input name="note" maxLength={2000} aria-label={t("apply")} /><button className="btn">{t("apply")}</button></form>}
        </article>
      ))}
      {employer && (
        <form action={postJob} className="grid gap-3"><h2>{t("post")}</h2>
          <input name="title" required minLength={3} maxLength={120} placeholder={t("title")} />
          <textarea name="description" required maxLength={4000} placeholder={t("desc")} />
          <input name="location" placeholder={t("location")} /><input name="salary" placeholder={t("salary")} />
          <button className="btn">{t("post")}</button></form>
      )}
    </div>
  );
}
