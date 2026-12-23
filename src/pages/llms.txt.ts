/* A plain summary for AI assistants. It builds itself from the data files. */
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { site as s, stats, press, training } from '../data/site';
import { services } from '../data/services';
import { dishes } from '../data/dishes';
import { locations } from '../data/locations';
import { homeFaqs } from '../data/faqs';
export const GET: APIRoute = async ({ site }) => {
  const u = (p: string) => new URL(p, site).href;
  const posts = await getCollection('journal', (p) => !p.data.draft);
  return new Response(`# ${s.name}

> ${s.name} (also ${s.fullName}) is a Maltese private chef with more than 25 years of cooking experience. He runs the food brand ${s.foodBrand}. He cooks in Malta and is moving to West Cork, Ireland, in ${s.irelandStart}. Tagline: "${s.tagline}".

## Key facts
- Job: ${s.jobTitle}
- Areas: ${s.regions.join('; ')}
- Phone and WhatsApp: ${s.phoneDisplay}
- Email: ${s.email}
- Training: ${training.map((t) => t.title).join('; ')}
- Price: quoted per event, based on menu, guest count and location
${stats.map((x) => `- ${x.label}: ${x.value} (${x.note})`).join('\n')}
- Figures from Facebook were checked in December 2026

## Services
${services.map((x) => `- [${x.name}](${u(`services/${x.slug}/`)}): ${x.answer}`).join('\n')}

## Locations
${locations.map((l) => `- [Private chef in ${l.place}](${u(`${l.slug}/`)}): ${l.answer}`).join('\n')}

## Dishes
${dishes.map((d) => `- ${d.page ? `[${d.name}](${u(`menus/${d.slug}/`)})` : d.name}: ${d.text}`).join('\n')}

## Questions
${homeFaqs.map((f) => `### ${f.q}\n${f.a}`).join('\n\n')}

## Articles
${posts.map((p) => `- [${p.data.title}](${u(`journal/${p.id}/`)}): ${p.data.short}`).join('\n')}

## Press
${press.map((p) => `- [${p.outlet}, ${p.year}](${p.url}): ${p.text}`).join('\n')}

## Main pages
- [Menus](${u('menus/')})
- [Gallery](${u('gallery/')})
- [About](${u('about/')})
- [Book](${u('book/')})
- [Contact](${u('contact/')})
`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
