import { getT } from "@/lib/i18n";
export default async function Loading() { return <p className="wrap">{(await getT()).t("loading")}</p>; }
