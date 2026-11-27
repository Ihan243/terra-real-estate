import { cookies } from "next/headers";
import { notFound, redirect } from "next/navigation";
import { pageTitle } from "../../src/data";
import Site from "../../src/Site";
type Props = {
  params: Promise<{ path?: string[] }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};
async function context(props: Props) {
  const path = (await props.params).path || [],
    query = await props.searchParams;
  const en =
    (query.lang ?? (await cookies()).get("terra_lang")?.value) === "en";
  return {
    path,
    en,
    title: pageTitle(path, en),
    query: Object.fromEntries(
      Object.entries(query).filter(
        (e): e is [string, string] => typeof e[1] === "string",
      ),
    ),
  };
}
export async function generateMetadata(props: Props) {
  const { title, en } = await context(props);
  const description = en
    ? "Explore the TERRA architectural collection in Costa Rica. Fictional properties and illustrative prices."
    : "Explore la colección arquitectónica de TERRA en Costa Rica. Propiedades ficticias y precios ilustrativos.";
  return {
    title: (title ?? "404") + " — TERRA Real Estate",
    description,
    openGraph: {
      title,
      description,
      locale: en ? "en_US" : "es_CR",
      siteName: "TERRA — Real Estate",
    },
  };
}
export default async function Page(props: Props) {
  const s = await context(props);
  if (!s.title) notFound();
  if (s.path.join("/") === "properties" && "range" in s.query) {
    const q = new URLSearchParams(s.query),
      [min, max] = q.get("range")!.split("-");
    q.delete("range");
    if (min && Number(min) > 0) q.set("minPrice", min);
    if (max && Number(max) > 0) q.set("maxPrice", max);
    for (const [key, value] of [...q]) if (!value) q.delete(key);
    redirect("/properties" + (q.size ? "?" + q : ""));
  }
  return <Site {...s} />;
}
