import Link from "next/link";
import "./globals.css";
import { getT, langs } from "@/lib/i18n";
import { setLang } from "./actions";

export const metadata = { title: "Passion to Profession" };

export default async function Layout({ children }: { children: React.ReactNode }) {
  const { lang, t } = await getT();
  return (
    <html lang={lang}>
      <head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Noto+Sans:wght@400;600;700&family=Noto+Sans+Telugu:wght@400;700&family=Noto+Sans+Devanagari:wght@400;700&display=swap" /></head>
      <body>
        <nav className="flex flex-wrap items-center gap-4 bg-navy px-4 py-3 text-white">
          <Link href="/" className="mr-auto font-bold">Passion to Profession</Link>
          <Link href="/jobs">{t("jobs")}</Link>
          <Link href="/passion-finder">{t("finder")}</Link>
          <Link href="/dashboard">{t("dashboard")}</Link>
          <Link href="/login">{t("login")}</Link>
          <form action={setLang} className="flex gap-2">
            {Object.entries(langs).map(([k, v]) => <button key={k} name="lang" value={k} aria-pressed={k === lang} className={k === lang ? "underline" : "opacity-70"}>{v}</button>)}
          </form>
        </nav>
        <main>{children}</main>
        <footer className="bg-navy p-6 text-center text-white">{t("tagline")}</footer>
      </body>
    </html>
  );
}
