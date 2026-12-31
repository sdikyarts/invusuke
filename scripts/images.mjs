// Makes every size of every picture ahead of time, so no visitor waits while the server resizes one.
// Runs before `dev` and `build`. Pictures that haven't changed are skipped.
import { mkdir, readdir, rm, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { IMAGE_WIDTHS } from "../lib/image-widths.mjs";

const SOURCE = "public";
const OUT = path.join(SOURCE, "_resized");

const modified = (file) => stat(file).then((s) => s.mtimeMs, () => 0);

const files = (await readdir(SOURCE, { recursive: true })).filter(
  (f) => /\.(png|jpe?g)$/.test(f) && !f.startsWith("_resized"),
);
const wanted = new Set();
let made = 0;

for (const file of files) {
  const from = path.join(SOURCE, file);
  const changed = await modified(from);
  for (const width of IMAGE_WIDTHS) {
    const to = path.join(OUT, `${file}.${width}.webp`);
    wanted.add(path.relative(OUT, to));
    if ((await modified(to)) >= changed) continue;
    await mkdir(path.dirname(to), { recursive: true });
    await sharp(from)
      .resize({ width, withoutEnlargement: true })
      // PNGs hold logos and screens with small text, so they keep more detail than photos.
      .webp({ quality: file.endsWith(".png") ? 90 : 80 })
      .toFile(to);
    made++;
  }
}

// Sizes of pictures that were renamed or removed.
for (const file of await readdir(OUT, { recursive: true }))
  if (file.endsWith(".webp") && !wanted.has(file)) await rm(path.join(OUT, file));

console.log(`Pictures ready: ${files.length}, ${made} new sizes`);
