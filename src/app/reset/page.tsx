import { getT } from "@/lib/i18n";
import { reset } from "../actions";

export default async function Page() {
  const { t } = await getT();
  return (
    <form action={reset} className="wrap grid max-w-md gap-3">
      <input name="password" type="password" minLength={8} required placeholder={t("password")} aria-label={t("password")} />
      <button className="btn">{t("save")}</button>
    </form>
  );
}
