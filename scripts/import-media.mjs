import fs from "node:fs/promises";
import path from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";
const root = "stitch_terra_luxury_real_estate_website";
await fs.mkdir("public/media", { recursive: true });
await fs.mkdir("src", { recursive: true });
const screens = {},
  urls = new Map();
const local = (u) =>
  "/media/" +
  createHash("sha256").update(u).digest("hex").slice(0, 12) +
  ".webp";
const pattern = /https:\/\/lh3\.googleusercontent\.com\/aida\/[\w-]+/g;
for (const d of await fs.readdir(root, { withFileTypes: true })) {
  if (!d.isDirectory()) continue;
  const html = await fs.readFile(path.join(root, d.name, "code.html"), "utf8");
  const matches = html.match(pattern) || [];
  screens[d.name.replace("terra_", "")] = Array.from(
    html.matchAll(
      /<img[^>]*?src="(https:\/\/lh3\.googleusercontent\.com\/aida\/[\w-]+)"/g,
    ),
    (m) => local(m[1]),
  );
  matches.forEach((u) => urls.set(u, local(u)));
  if (d.name.endsWith("property_details")) {
    const body = html.slice(
      html.indexOf("const DATA ="),
      html.indexOf("];", html.indexOf("const DATA =")),
    );
    const records = [
      ...body.matchAll(
        /desc: '([^']+)'[\s\S]*?agent: \['([^']+)', '[^']+'\],[\s\S]*?imgs: \[([^\]]+)\]/g,
      ),
    ].map((m) => ({
      description: m[1],
      agent: m[2],
      images: (m[3].match(pattern) || []).map(local),
    }));
    await fs.writeFile("src/details.json", JSON.stringify(records, null, 2));
  }
  if (d.name.endsWith("property_catalogue")) {
    const list = html
      .match(/const PROPERTIES = (\[[\s\S]*?\]);/)[1]
      .replace(pattern, local);
    const json = list
      .replace(/([{,]\s*)(\w+)\s*:/g, '$1"$2":')
      .replaceAll("'", '"');
    await fs.writeFile(
      "src/listings.json",
      JSON.stringify(JSON.parse(json), null, 2),
    );
  }
}
await fs.writeFile("src/media.json", JSON.stringify(screens, null, 2));
const work = [...urls];
let failed = 0;
await Promise.all(
  Array.from({ length: 8 }, async () => {
    for (let item; (item = work.pop());) {
      const [url, p] = item;
      try {
        const res = await fetch(url, { signal: AbortSignal.timeout(30000) });
        if (!res.ok) throw Error(String(res.status));
        await sharp(Buffer.from(await res.arrayBuffer()))
          .resize({ width: 1800, withoutEnlargement: true })
          .webp({ quality: 84 })
          .toFile("public" + p);
      } catch (e) {
        console.error(p, e.message);
        failed++;
      }
    }
  }),
);
console.log({
  screens: Object.keys(screens).length,
  unique: urls.size,
  failed,
});
process.exitCode = failed ? 1 : 0;
