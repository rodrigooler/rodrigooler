import fs from 'node:fs/promises';
import path from 'node:path';

import matter from 'gray-matter';
import { Feed } from 'feed';
import { ImageResponse } from 'next/og.js';
import sharp from 'sharp';

const root = process.cwd();
const postsDirectory = path.join(root, 'content/blog');
const publicDirectory = path.join(root, 'public');
const ogDirectory = path.join(publicDirectory, 'og-images');
const site = JSON.parse(await fs.readFile(path.join(root, 'data/site.json'), 'utf8'));
const siteUrl = site.url;
const siteTitle = site.name;
const siteDescription = site.description;

function comparePostsByDateDesc(a, b) {
  const dateDelta = new Date(b.date).getTime() - new Date(a.date).getTime();

  if (dateDelta !== 0) {
    return dateDelta;
  }

  return new Date(b.lastModified).getTime() - new Date(a.lastModified).getTime();
}

function slugify(value) {
  return value
    .toLowerCase()
    .trim()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

async function readPosts() {
  try {
    const files = await fs.readdir(postsDirectory);
    const posts = [];

    for (const file of files) {
      if (!file.endsWith('.md')) continue;

      const slug = file.replace(/\.md$/, '');
      const filePath = path.join(postsDirectory, file);
      const raw = await fs.readFile(filePath, 'utf8');
      const { data } = matter(raw);

      if (data.draft) continue;
      if (!data.title || !data.description || !data.date || !Array.isArray(data.tags)) continue;

      posts.push({
        slug,
        title: data.title,
        description: data.description,
        date: data.date,
        tags: data.tags,
        canonical: data.canonical,
        lastModified: new Date(data.updated ?? data.date).toISOString(),
      });
    }

    return posts.sort(comparePostsByDateDesc);
  } catch {
    return [];
  }
}

async function writeFile(filePath, content) {
  await fs.mkdir(path.dirname(filePath), { recursive: true });
  await fs.writeFile(filePath, content, 'utf8');
}

const share = { width: 1200, height: 630 };

/** The first film frame, with the heart moved to the right and the left side darkened for the text. */
async function shareBackground() {
  const heart = await sharp(path.join(publicDirectory, 'film/d/000.webp')).resize({ height: 630 }).toBuffer({ resolveWithObject: true });
  const shade = `<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <linearGradient id="g"><stop offset="0.3" stop-color="#060507"/><stop offset="0.5" stop-color="#060507" stop-opacity="0.8"/><stop offset="0.8" stop-color="#060507" stop-opacity="0"/></linearGradient>
    <rect width="1200" height="630" fill="url(#g)"/><rect x="72" y="66" width="13" height="26" fill="#c1121f"/></svg>`;
  const left = 220;
  const cut = await sharp(heart.data).extract({ left: heart.info.width - (share.width - left) - 40, top: 0, width: share.width - left, height: 630 }).toBuffer();

  return sharp({ create: { ...share, channels: 3, background: '#060507' } })
    .composite([{ input: cut, left, top: 0 }, { input: Buffer.from(shade) }])
    .png()
    .toBuffer();
}

const el = (style, children) => ({ type: 'div', props: { style: { display: 'flex', ...style }, children } });

/** The font file travels with the repo, so CI draws the same image as a laptop. */
async function writeShareImage(filePath, { background, font, title, label, footer, size }) {
  const text = new ImageResponse(
    el({ width: '100%', height: '100%', flexDirection: 'column', justifyContent: 'space-between', padding: '58px 72px', color: '#ede6e3', fontSize: 26 }, [
      el({ paddingLeft: 30, color: '#d6cecb' }, label),
      el({ width: 700, fontSize: size, lineHeight: 1.04, letterSpacing: '-0.035em' }, title),
      el({ color: '#ff8a92' }, footer),
    ]),
    { ...share, fonts: [{ name: 'Oler Sans', data: font }] },
  );

  await sharp(background)
    .composite([{ input: Buffer.from(await text.arrayBuffer()) }])
    .jpeg({ quality: 84, mozjpeg: true })
    .toFile(filePath);
}

async function writeShareImages(posts) {
  const background = await shareBackground();
  const font = await fs.readFile(path.join(root, 'scripts/fonts/oler-sans.ttf'));
  const pages = [
    { file: 'og-home.jpg', title: 'I build the systems money runs through.', footer: 'TypeScript (Bun)  ·  Rust  ·  Blood  ·  PostgreSQL', size: 82 },
    { file: 'og-cv.jpg', title: 'CTO, 4x co-founder. 14+ years in payments.', footer: 'PrismaPay  ·  Clarian  ·  Onda  ·  Brokerse', size: 74 },
    { file: 'og-blog.jpg', title: 'Security, backend and AI tools, in writing.', footer: 'oler.pages.dev/blog', size: 74 },
  ];

  await fs.mkdir(ogDirectory, { recursive: true });
  for (const { file, ...page } of pages) {
    await writeShareImage(path.join(publicDirectory, file), { background, font, label: 'Rodrigo Oler, CTO & Software Engineer', ...page });
  }
  for (const post of posts) {
    await writeShareImage(path.join(ogDirectory, `${post.slug}.jpg`), {
      background,
      font,
      title: post.title,
      label: 'Rodrigo Oler, blog',
      footer: post.tags.slice(0, 4).join('  ·  '),
      size: post.title.length > 60 ? 56 : 66,
    });
  }
}

function buildSitemap(posts) {
  const latest = posts[0]?.lastModified;
  const urls = [
    { loc: `${siteUrl}/` },
    { loc: `${siteUrl}/cv/` },
    { loc: `${siteUrl}/blog/`, lastmod: latest },
    { loc: `${siteUrl}/blog/archive/`, lastmod: latest },
  ];

  for (let page = 2; page <= Math.ceil(posts.length / site.blog.perPage); page += 1) {
    urls.push({ loc: `${siteUrl}/blog/page/${page}/`, lastmod: latest });
  }

  const tags = new Map();
  for (const post of posts) {
    // Republished posts name another site as the original, so they do not belong here.
    if (!post.canonical) urls.push({ loc: `${siteUrl}/blog/${post.slug}/`, lastmod: post.lastModified });
    for (const slug of new Set(post.tags.map(slugify))) tags.set(slug, [...(tags.get(slug) ?? []), post]);
  }

  // Same rule as app/blog/tags/[tag]/page.tsx: a tag with one post is noindex.
  for (const [slug, tagged] of tags) {
    if (tagged.length > 1) urls.push({ loc: `${siteUrl}/blog/tags/${slug}/`, lastmod: tagged[0].lastModified });
  }

  return (
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map(({ loc, lastmod }) => `  <url><loc>${loc}</loc>${lastmod ? `<lastmod>${lastmod}</lastmod>` : ''}</url>`).join('\n') +
    `\n</urlset>\n`
  );
}

function buildRobots() {
  return `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;
}

function buildFeed(posts) {
  const feed = new Feed({
    title: `${siteTitle} - Blog`,
    description: site.blog.description,
    id: siteUrl,
    link: siteUrl,
    language: 'en',
    favicon: `${siteUrl}/favicon.ico`,
    copyright: `Copyright ${new Date().getFullYear()}, Rodrigo Oler`,
    updated: posts[0] ? new Date(posts[0].lastModified) : new Date(),
    feedLinks: {
      rss: `${siteUrl}/rss.xml`,
    },
  });

  for (const post of posts) {
    feed.addItem({
      title: post.title,
      id: `${siteUrl}/blog/${post.slug}`,
      link: `${siteUrl}/blog/${post.slug}/`,
      description: post.description,
      date: new Date(post.date),
      updated: new Date(post.lastModified),
      category: post.tags.map((term) => ({ name: term })),
    });
  }

  return feed.rss2();
}

function buildLlmTxt(posts) {
  return `# ${siteTitle}

> ${siteDescription}

Based in ${site.location}. ${site.availability}

Works with ${site.stack.join(', ')}.

## Key pages

- [Home](${siteUrl}/): work, experience and contact
- [CV](${siteUrl}/cv/): full work history
- [Blog](${siteUrl}/blog/): ${site.blog.description}
- [All articles](${siteUrl}/blog/archive/)

## Articles

${posts.map((post) => `- [${post.title}](${siteUrl}/blog/${post.slug}/): ${post.description}`).join('\n')}
`;
}

async function main() {
  const posts = await readPosts();

  await writeFile(path.join(publicDirectory, 'robots.txt'), buildRobots());
  await writeFile(path.join(publicDirectory, 'sitemap.xml'), buildSitemap(posts));
  await writeFile(path.join(publicDirectory, 'rss.xml'), buildFeed(posts));
  await writeFile(path.join(publicDirectory, 'llms.txt'), buildLlmTxt(posts));

  await writeShareImages(posts);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});
