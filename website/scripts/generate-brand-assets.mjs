import { writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { brandMark, brandWordmark, brandWordmarkLight, browserIcon } from '../src/data/brand.ts';
const publicDirectory = new URL('../public/', import.meta.url);
await writeFile(new URL('brand-wordmark.svg', publicDirectory), brandWordmark);
await writeFile(new URL('brand-wordmark-light.svg', publicDirectory), brandWordmarkLight);
if (!process.argv.includes('--wordmarks-only')) {
  await writeFile(new URL('favicon.svg', publicDirectory), browserIcon);
  await writeFile(new URL('brand-mark.svg', publicDirectory), brandMark);
  for (const [name, size] of [
    ['favicon-32.png', 32],
    ['favicon-48.png', 48],
    ['apple-touch-icon.png', 180],
  ]) {
    await sharp(Buffer.from(browserIcon))
      .resize(size, size)
      .png()
      .toFile(fileURLToPath(new URL(name, publicDirectory)));
  }
}
console.log('Created website wordmarks and, unless skipped, navy browser icons.');
