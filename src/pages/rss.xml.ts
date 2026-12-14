import type { APIRoute } from 'astro';
import { siteConfig } from '../data/portfolio';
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

  const itemsXml = posts
    .map((post) => {
      const link = `${baseUrl}/blog/${post.id}/`;
      return [
        '    <item>',
        `      <title>${escapeXml(post.data.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <description>${escapeXml(post.data.description)}</description>`,
        `      <pubDate>${post.data.publishedAt.toUTCString()}</pubDate>`,
        `      <category>${escapeXml(post.data.category)}</category>`,
        '    </item>'
      ].join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${siteConfig.fullName} | ${siteConfig.blogSection.pageTitle}`)}</title>
    <link>${escapeXml(`${baseUrl}/blog/`)}</link>
    <description>${escapeXml(siteConfig.blogSection.pageDescription)}</description>
    <language>en-us</language>
    <atom:link href="${escapeXml(`${baseUrl}/rss.xml`)}" rel="self" type="application/rss+xml" />
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8'
    }
  });
};
