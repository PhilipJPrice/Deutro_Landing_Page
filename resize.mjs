import sharp from 'sharp';
import { mkdir } from 'node:fs/promises';

await mkdir('public/images', { recursive: true });

const make = (w, h, name) =>
  sharp('assets/utah_mountains2.png')
    .resize(w, h)
    .webp({ quality: 75 })
    .toFile(`public/images/${name}.webp`);

for (const w of [480, 800, 1200]) await make(w, Math.round(w * 4 / 3), `hero-p-${w}`);
for (const w of [1024, 1600, 1920, 2560]) await make(w, Math.round(w * 9 / 16), `hero-${w}`);
