/**
 * Converts the AI-generated PNG artwork in public/images into lean WebP files
 * and removes the heavy originals. Run with: npm run images:optimize
 */
import { readdir, unlink, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const dir = path.join(process.cwd(), "public", "images");

const RULES = {
  hero: { width: 1400, quality: 82 },
  store: { width: 1800, quality: 80 },
  pharmacist: { width: 1200, quality: 82 },
  ritual: { width: 1200, quality: 82 },
  product: { width: 1000, height: 1000, fit: "cover", quality: 82 },
  branch: { width: 1600, quality: 80 },
};

function ruleFor(name) {
  return Object.entries(RULES).find(([key]) => name.startsWith(key))?.[1] ?? { width: 1600, quality: 82 };
}

const files = (await readdir(dir)).filter((file) => file.endsWith(".png"));
let before = 0;
let after = 0;

for (const file of files) {
  const input = path.join(dir, file);
  const output = path.join(dir, file.replace(/\.png$/, ".webp"));
  const rule = ruleFor(file);
  before += (await stat(input)).size;

  await sharp(input).rotate().resize(rule).webp({ quality: rule.quality, effort: 5 }).toFile(output);
  after += (await stat(output)).size;
  await unlink(input);

  console.log(`✓ ${file} → ${path.basename(output)}`);
}

console.log(`\nDone. ${(before / 1024 / 1024).toFixed(1)} MB → ${(after / 1024 / 1024).toFixed(1)} MB`);
