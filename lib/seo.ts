import type { Metadata } from 'next';

import { site } from '@/lib/site';

export const personId = `${site.url}/#person`;

/** Pages are served with a trailing slash; without it Cloudflare answers with a redirect. */
export const absoluteUrl = (path: string) => `${site.url}${path.replace(/\/*$/, '/')}`;

/** Next replaces openGraph and twitter as a whole per page, so every page has to state its own. */
export function pageMetadata({ title, description, path, image = '/og-home.jpg' }: { title: string; description: string; path: string; image?: string }): Metadata {
  const url = absoluteUrl(path);
  const images = [{ url: image, width: 1200, height: 630, alt: title }];

  return {
    title,
    description,
    alternates: { canonical: url, types: { 'application/rss+xml': `${site.url}/rss.xml` } },
    openGraph: { type: 'website', siteName: site.name, url, title, description, images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}
