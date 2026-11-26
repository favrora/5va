import { publicDir } from 'astro:config/server';
import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { brandWordmarkLight } from '../../../data/brand.ts';
import { shareImages } from '../../../data/share-images.ts';

export function getStaticPaths() {
  return Array.from(shareImages.values(), (image) => ({
    params: { card: image.key },
    props: { image },
  }));
}

type ShareImage = typeof shareImages extends Map<string, infer Image> ? Image : never;

function escape(text: string) {
  return text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
}

function wrap(text: string, limit: number) {
  const lines = [''];
  for (const word of text.split(' ')) {
    const last = lines.at(-1) ?? '';
    const line = last ? `${last} ${word}` : word;
    if (last && line.length > limit) lines.push(word);
    else lines[lines.length - 1] = line;
  }
  return lines;
}

export const GET: APIRoute = async ({ props }) => {
  const { image } = props as { image: ShareImage };
  const { width, height } = image;
  if ('image' in image) {
    const original = new URL(image.image.replace(/^\//, ''), publicDir);
    const jpeg = await sharp(decodeURIComponent(original.pathname).replace(/^\/(?=[a-z]:\/)/i, ''))
      .resize(width, height, { fit: 'contain', background: '#101f38' })
      .keepXmp()
      .jpeg({ quality: 84, mozjpeg: true })
      .toBuffer();
    return new Response(new Uint8Array(jpeg), { headers: { 'Content-Type': 'image/jpeg' } });
  }

  const wordmark = brandWordmarkLight.replace(/^<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  const heading = wrap(image.heading, 27)
    .map((line, i) => `<text x="68" y="${266 + 61 * i}">${escape(line)}</text>`)
    .join('');
  const context = wrap(image.context, 53)
    .map((line, i) => `<text x="70" y="${482 + 32 * i}">${escape(line)}</text>`)
    .join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="0 0 1200 630">
    <rect width="1200" height="630" fill="#101f38"/>
    <g fill="none" stroke="#263d62" stroke-width="2">
      <circle cx="1120" cy="419" r="329"/><circle cx="1120" cy="419" r="258"/>
      <path d="M835 584l240-240m-189 258 241-241"/>
    </g>
    <circle cx="1075" cy="345" r="8" fill="#f7c94d"/>
    <svg x="69" y="40" width="167" height="118" viewBox="85 135 530 430">${wordmark}</svg>
    <path d="M68 182h60" stroke="#f7c94d" stroke-width="5" stroke-linecap="round"/>
    <g font-family="Arial, Liberation Sans, sans-serif" font-size="55" font-weight="700" fill="#f8fafc">${heading}</g>
    <g font-family="Arial, Liberation Sans, sans-serif" font-size="25" fill="#d8e2f2">${context}</g>
    <text x="69" y="573" font-family="Arial, Liberation Sans, sans-serif" font-size="19" font-weight="700" fill="#f7c94d">5varepair.com</text>
  </svg>`;
  const jpeg = await sharp(new TextEncoder().encode(svg))
    .jpeg({ quality: 91, mozjpeg: true })
    .toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { 'Content-Type': 'image/jpeg' } });
};
