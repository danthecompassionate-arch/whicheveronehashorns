// Lists every page in this folder for search engines. New pages are added on their own; the not-found page is left out.
const pages = Object.keys(import.meta.glob('./*.astro'))
  .map((file) => file.slice(2, -6))
  .filter((name) => name !== '404')
  .map((name) => (name === 'index' ? '/' : `/${name}`))
  .sort();

export const GET = ({ site }: { site: URL }) =>
  new Response(
    `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.map((path) => `  <url><loc>${new URL(path, site)}</loc></url>`).join('\n')}
</urlset>
`,
    { headers: { 'Content-Type': 'application/xml' } },
  );
