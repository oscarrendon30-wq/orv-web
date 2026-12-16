import sharp from "sharp";
import { readFile, mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const manifest = JSON.parse(await readFile("src/data/portfolio-image-previews.json", "utf8"));
for (const [src, maxEdge] of Object.entries(manifest)) {
  if (!src.startsWith("/images/portfolio/") || !src.endsWith(".webp") || !Number.isInteger(maxEdge)) {
    throw new Error("Invalid preview manifest entry: " + src);
  }
  const original = path.join("public", src.slice(1));
  const target = path.join("public", src.replace("/images/", "images/previews/"));
  const originalBytes = (await stat(original)).size;
  let buffer;
  for (const quality of [90, 86, 82]) {
    buffer = await sharp(original).rotate().resize({
      width: maxEdge, height: maxEdge, fit: "inside", withoutEnlargement: true,
    }).webp({ quality, effort: 6 }).toBuffer();
    if (buffer.length <= 400000) break;
  }
  if (!buffer || buffer.length >= originalBytes) {
    throw new Error("Preview is not smaller than original: " + src);
  }
  await mkdir(path.dirname(target), { recursive: true });
  await writeFile(target, buffer);
  console.log("[portfolio-preview]", src, originalBytes, "->", buffer.length, "bytes");
}
