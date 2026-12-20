import { getT } from "@/lib/i18n";

const options = ["cooking", "tailoring", "farming", "teaching", "computers"] as const;

export default async function Finder({ searchParams }: { searchParams: Promise<{ i?: string | string[] }> }) {
  const { t } = await getT();
  const picked = [(await searchParams).i ?? []].flat();
  return (
    <div className="wrap grid gap-4">
      <h2>{t("finder")}</h2><p className="bg-mint p-3">{t("rules")}</p>
      <form className="grid gap-2">
        {options.map((o) => <label key={o} className="flex gap-2"><input className="!w-auto" type="checkbox" name="i" value={o} defaultChecked={picked.includes(o)} />{t(o)}</label>)}
        <button className="btn justify-self-start">{t("search")}</button>
      </form>
      {options.filter((o) => picked.includes(o)).map((o) => <article key={o} className="rounded-lg border p-4"><b>{t(`${o}Idea`)}</b><p>{t("why")}: {t(o)}</p></article>)}
    </div>
  );
}
