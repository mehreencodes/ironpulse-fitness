import { readdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

for (const file of await readdir("public", { recursive: true })) {
  if (!/\.jpe?g$/i.test(file)) continue;

  const target = path.join("public", file);
  const input = await readFile(target);
  const output = await sharp(input)
    .rotate()
   .resize({
  width: file === "hero-mobile.jpg" ? 800 : /^(programs|trainers|gallery)/.test(file) ? 900 : 1600,
  withoutEnlargement: true,
})
    .jpeg({ quality: 72, mozjpeg: true })
    .toBuffer();

  if (output.length < input.length * 0.9) {
    await writeFile(target, output);
    console.log(file, `${Math.round(input.length / 1024)}KB → ${Math.round(output.length / 1024)}KB`);
  }
}