import type { APIRoute } from 'astro';
import { getPublishedTools, siteConfig } from '../data/portfolio';
import { getPublishedPosts } from '../utils/blog';

function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

export const GET: APIRoute = async ({ site }) => {
  const baseUrl = (site ?? new URL(siteConfig.siteUrl)).toString().replace(/\/$/, '');
  const posts = await getPublishedPosts();
  const tools = getPublishedTools();

  const latestPostDate =
    posts.length > 0
      ? (posts[0].data.updatedAt ?? posts[0].data.publishedAt).toISOString().split('T')[0]
      : '2026-12-17';

  const latestToolDate = tools
    .map((t) => t.datePublished)
    .filter((d): d is string => Boolean(d))
    .sort()
    .at(-1) ?? '2026-08-01';

  const urls: string[] = [];

  const addUrl = (loc: string, lastmod?: string, videoBlock?: string) => {
    urls.push(
      [
        '  <url>',
        `    <loc>${escapeXml(loc)}</loc>`,
        lastmod ? `    <lastmod>${escapeXml(lastmod)}</lastmod>` : null,
        videoBlock ?? null,
        '  </url>'
      ]
        .filter(Boolean)
        .join('\n')
    );
  };

  addUrl(`${baseUrl}/`, latestPostDate);
  addUrl(`${baseUrl}/blog/`, latestPostDate);
  addUrl(`${baseUrl}/tools/`, latestToolDate);

  for (const post of posts) {
    const loc = `${baseUrl}/blog/${post.id}/`;
    const lastmod = (post.data.updatedAt ?? post.data.publishedAt).toISOString().split('T')[0];

    let videoXml: string | undefined;
    if (post.data.video) {
      const v = post.data.video;
      const thumbnailLoc = new URL(v.poster, `${baseUrl}/`).toString();
      const contentLoc = new URL(v.src, `${baseUrl}/`).toString();
      videoXml = [
        '    <video:video>',
        `      <video:thumbnail_loc>${escapeXml(thumbnailLoc)}</video:thumbnail_loc>`,
        `      <video:title>${escapeXml(v.title)}</video:title>`,
        `      <video:description>${escapeXml(v.description)}</video:description>`,
        `      <video:content_loc>${escapeXml(contentLoc)}</video:content_loc>`,
        `      <video:duration>${Math.round(v.durationSeconds)}</video:duration>`,
        `      <video:publication_date>${escapeXml(v.uploadDate)}</video:publication_date>`,
        '      <video:family_friendly>yes</video:family_friendly>',
        '    </video:video>'
      ].join('\n');
    }

    addUrl(loc, lastmod, videoXml);
  }

  for (const tool of tools) {
    addUrl(`${baseUrl}/tools/${tool.slug}/`, tool.datePublished);
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:video="http://www.google.com/schemas/sitemap-video/1.1">
${urls.join('\n')}
</urlset>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  });
};
