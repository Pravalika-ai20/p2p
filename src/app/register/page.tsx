import { getT, langs } from "@/lib/i18n";
import { configured } from "@/lib/supabase";
import { RegisterForm } from "./RegisterForm";

const groups = [
  "student",
  "women",
  "farmer",
  "graduate",
  "unemployed",
  "freelancer",
  "skilled",
  "entrepreneur",
] as const;

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { t, lang } = await getT();
  const { category } = await searchParams;
  const defaultCategory =
    category && (groups as readonly string[]).includes(category)
      ? category
      : "student";

  return (
    <RegisterForm
      configured={configured}
      defaultCategory={defaultCategory}
      defaultLang={lang}
      groups={groups.map((g) => ({ value: g, label: t(g) }))}
      languages={Object.entries(langs).map(([k, v]) => ({ value: k, label: v }))}
      labels={{
        start: t("start"),
        creating: t("creating"),
        name: t("name"),
        email: t("email"),
        password: t("password"),
        check: t("check"),
        err: t("err"),
        missingConfig: t("missingConfig"),
        passwordMin: t("passwordMin"),
        alreadyExists: t("alreadyExists"),
      }}
    />
  );
}
