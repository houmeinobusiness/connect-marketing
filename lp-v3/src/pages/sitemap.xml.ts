import { isPublicBuild } from '../lib/indexing';
export const prerender = true;
export function GET() {
  const urls = isPublicBuild ? ['https://connect-mkt.jp/', 'https://connect-mkt.jp/privacy/', 'https://connect-mkt.jp/line-lp/'] : [];
  return new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' + urls.map(url => `<url><loc>${url}</loc></url>`).join('') + '</urlset>', { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
