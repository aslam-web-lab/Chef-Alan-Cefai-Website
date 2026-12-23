import type { APIRoute } from 'astro';
const bots = ['Googlebot', 'Google-Extended', 'Bingbot', 'Applebot', 'OAI-SearchBot', 'ChatGPT-User', 'GPTBot', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User'];
export const GET: APIRoute = ({ site }) =>
  new Response(`User-agent: *\nAllow: /\n\n# Search and AI assistants are welcome\n${bots.map((b) => `User-agent: ${b}`).join('\n')}\nAllow: /\n\nSitemap: ${new URL('sitemap-index.xml', site)}\n`);
