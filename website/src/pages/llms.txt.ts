import type { APIRoute } from 'astro';
import { services, areas } from '../data/content';
import { articles } from '../data/journal';
import { serviceLocations } from '../data/territory';
import intro from '../data/llms-base.txt?raw';

// A compact publisher directory. Keep the readable HTML and sitemap authoritative.
export const GET: APIRoute = ({ site }) => {
  const link = (name: string, path: string) => '- [' + name + '](' + new URL(path, site).href + ')';
  const output = [
    intro.replaceAll('https://5varepair.com/', new URL('/', site).href).trim(),
    '## In-home repair services',
    services.map((s) => link(s.title, '/services/' + s.slug + '/')).join('\n'),
    '## Service area by home ZIP code',
    areas.map((a) => link(a.title, '/service-areas/' + a.slug + '/')).join('\n'),
    serviceLocations
      .map(([zip, town]) => link(town + ', PA ' + zip, '/service-areas/#zip-' + zip))
      .join('\n'),
    '## Repair guides',
    'Guides provide general information. A guide about a brand or model does not establish manufacturer authorization or availability of service. Confirm the model and ZIP with 5VA.',
    articles.map((a) => link(a.title, '/blog/' + a.slug + '/')).join('\n'),
  ].join('\n\n');
  return new Response(output + '\n', { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
