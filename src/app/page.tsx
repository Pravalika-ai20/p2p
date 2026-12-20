import Link from "next/link";
import { getT, type Key } from "@/lib/i18n";

export default async function Home() {
  const { t } = await getT();
  const groups: Key[] = ["student", "women", "farmer", "graduate", "unemployed", "freelancer", "skilled", "entrepreneur"];
  return (
    <>
      <section className="bg-mint"><div className="wrap py-20">
        <h1 className="max-w-3xl">{t("headline")}</h1>
        <p className="my-6 max-w-xl text-lg">{t("sub")}</p>
        <div className="flex flex-wrap gap-3"><Link className="btn" href="/register">{t("start")}</Link><Link className="btn bg-navy" href="/jobs">{t("explore")}</Link></div>
      </div></section>
      <section className="wrap"><h2>{t("mission")}</h2><p>{t("missionText")}</p></section>
      <section className="wrap"><h2>{t("how")}</h2><ol className="list-decimal pl-5">{(["s1", "s2", "s3"] as const).map((k) => <li key={k}>{t(k)}</li>)}</ol></section>
      <section className="wrap"><h2>{t("explore")}</h2><ul className="flex flex-wrap gap-2">{groups.map((g) => <li key={g}><Link className="btn" href={`/register?category=${g}`}>{t(g)}</Link></li>)}</ul></section>
      <section className="wrap"><h2>{t("finder")}</h2><Link className="btn" href="/passion-finder">{t("start")}</Link></section>
      <section className="wrap"><h2>{t("learn")}</h2><p>{t("learnText")}</p></section>
      <section className="wrap"><h2>{t("stories")}</h2><p>{t("storyText")}</p></section>
      <section className="wrap"><h2>{t("join")}</h2><Link className="btn" href="/register">{t("start")}</Link></section>
    </>
  );
}
