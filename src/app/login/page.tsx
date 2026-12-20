import { getT } from "@/lib/i18n";
import { login, forgot } from "../actions";

export default async function Page({ searchParams }: { searchParams: Promise<{ m?: string }> }) {
  const { t } = await getT();
  const { m } = await searchParams;
  const email = <input name="email" type="email" required placeholder={t("email")} aria-label={t("email")} />;
  return (
    <div className="wrap grid max-w-md gap-8">
      {(m === "err" || m === "check" || m === "demo") && <p role="status">{t(m)}</p>}
      <form action={login} className="grid gap-3"><h2>{t("login")}</h2>{email}
        <input name="password" type="password" required placeholder={t("password")} aria-label={t("password")} />
        <button className="btn">{t("login")}</button></form>
      <form action={forgot} className="grid gap-3">{email}<button className="btn bg-navy">{t("forgot")}</button></form>
    </div>
  );
}
