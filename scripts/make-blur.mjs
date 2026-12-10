// Makes a tiny blurred preview for every photo in public/images (except logos), shown while the
// real photo loads. Writes lib/content/photo-blur.json: { "/images/<path>.jpg": "data:image/webp;base64,…" }.
// Re-run after adding photos: node scripts/make-blur.mjs
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const root = path.resolve(import.meta.dirname, '..');
const dir = path.join(root, 'public/images');
const out = {};

function* walk(d) {
  for (const e of fs.readdirSync(d, { withFileTypes: true })) {
    const p = path.join(d, e.name);
    if (e.isDirectory()) { if (e.name !== 'logo') yield* walk(p); }
    else if (/\.(jpe?g|png|webp)$/i.test(e.name)) yield p;
  }
}

for (const file of walk(dir)) {
  const buf = await sharp(file).resize(16, 16, { fit: 'inside' }).webp({ quality: 50 }).toBuffer();
  const key = '/images/' + path.relative(dir, file).split(path.sep).join('/');
  out[key] = `data:image/webp;base64,${buf.toString('base64')}`;
}

const sorted = Object.fromEntries(Object.entries(out).sort(([a], [b]) => a.localeCompare(b)));
fs.writeFileSync(path.join(root, 'lib/content/photo-blur.json'), JSON.stringify(sorted, null, 0).replace(/","/g, '",\n"') + '\n');
console.log(`wrote ${Object.keys(sorted).length} previews`);
