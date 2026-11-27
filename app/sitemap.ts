import { headers } from "next/headers";
import { pages, properties, locations, agents } from "../src/data";
export default async function sitemap() {
  const h = await headers(),
    host = h.get("host") || "localhost:3000";
  const base =
    process.env.SITE_URL ||
    (host.startsWith("localhost") || host.startsWith("127.")
      ? "http://"
      : "https://") + host;
  return [
    ...Object.keys(pages),
    ...properties.map((p) => "properties/" + p.slug),
    ...locations.map((l) => "locations/" + l.slug),
    ...agents.map((a) => "agents/" + a.slug),
  ].map((p) => ({ url: base + "/" + p }));
}
