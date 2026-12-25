import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { renderOgImage } from '../../lib/og-image.js';

const pilarLabel = { salud: 'IA en salud', automatizacion: 'Automatización', 'ia-general': 'IA general' };

// Una imagen por artículo, nota Extra y ranking: /og/<sección>/<id>.png
export async function getStaticPaths() {
  const [blog, extra, rankings] = await Promise.all([
    getCollection('blog', ({ data }) => !data.draft),
    getCollection('extra', ({ data }) => !data.draft),
    getCollection('rankings', ({ data }) => !data.draft),
  ]);
  return [
    ...blog.map(({ id, data }) => ({ params: { slug: `blog/${id}` }, props: { title: data.title, kicker: pilarLabel[data.pilar], pubDate: data.pubDate } })),
    ...extra.map(({ id, data }) => ({ params: { slug: `extra/${id}` }, props: { title: data.headline, kicker: 'Extra', pubDate: data.pubDate } })),
    ...rankings.map(({ id, data }) => ({ params: { slug: `rankings/${id}` }, props: { title: data.title, kicker: 'Tendencias', pubDate: data.pubDate } })),
  ];
}

export const GET: APIRoute = async ({ props }) => {
  const date = new Intl.DateTimeFormat('es-CL', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }).format(props.pubDate);
  const png = await renderOgImage({ title: props.title, kicker: props.kicker, date });
  return new Response(new Uint8Array(png), { headers: { 'Content-Type': 'image/png' } });
};
