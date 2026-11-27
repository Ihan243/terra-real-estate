import fs from "node:fs/promises";
import sharp from "sharp";
// Stitch media key -> substitute photograph, under the Pexels License.
const photos = {
  "0b64ff95f26d": 258154,
  dda5f2d41b68: 1396122,
  aab4bcd18f13: 261327,
  "48f90dea76a4": 106399,
  "75fbd9d0a25e": 1643383,
  "343d3a2694f2": 457882,
  "02d3405a9d85": 189296,
  "87946cc385d8": 259588,
  "93376e8bb1f1": 1571460,
  aee7765c2ab4: 1080721,
};
await fs.mkdir("public/media", { recursive: true });
await Promise.all(
  Object.entries(photos).map(async ([key, id]) => {
    const response = await fetch(
      "https://images.pexels.com/photos/" +
        id +
        "/pexels-photo-" +
        id +
        ".jpeg?auto=compress&cs=tinysrgb&w=" +
        (id === 258154 ? 1920 : 1100),
    );
    if (!response.ok) throw Error(id + " " + response.status);
    await sharp(Buffer.from(await response.arrayBuffer()))
      .webp({ quality: 82 })
      .toFile("public/media/" + key + ".webp");
  }),
);
for (const key of Object.keys(photos)) {
  for (const width of [480, 800]) {
    await sharp("public/media/" + key + ".webp")
      .resize({ width, withoutEnlargement: true })
      .webp({ quality: 74 })
      .toFile("public/media/" + key + "-" + width + ".webp");
  }
}
console.log("Illustrative photos ready");
