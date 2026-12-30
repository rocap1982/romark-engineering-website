// Makes the smaller WebP copies that src/components/Photo.astro serves to phones,
// and records every photo's size in src/data/image-manifest.json.
// Run after adding a photo: npm run images
// After replacing a photo, name it so its copies are remade: npm run images -- <part of filename> ...
import { readdirSync, existsSync, writeFileSync } from 'node:fs';
import { join, relative } from 'node:path';
import sharp from 'sharp';

const ROOT = 'public/images';
const WIDTHS = [480, 960];
const REMAKE = process.argv.slice(2);
const manifest = {};

for (const entry of readdirSync(ROOT, { recursive: true }).sort()) {
  if (!/\.(jpe?g|png)$/i.test(entry) || /favicon|logo|og-default/.test(entry)) continue;
  const file = join(ROOT, entry);
  const { width, height } = await sharp(file).metadata();
  const variants = WIDTHS.filter((w) => w < width);
  for (const w of variants) {
    const out = file.replace(/\.\w+$/, `-${w}.webp`);
    if (!existsSync(out) || REMAKE.some((name) => entry.includes(name))) await sharp(file).resize({ width: w }).webp({ quality: 75 }).toFile(out);
  }
  manifest['/' + relative('public', file).replaceAll('\\', '/')] = { width, height, variants };
}
writeFileSync('src/data/image-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
console.log(`${Object.keys(manifest).length} photos`);
