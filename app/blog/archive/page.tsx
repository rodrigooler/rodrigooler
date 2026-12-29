import type { Metadata } from 'next';

import { BlogArchivePage } from '@/components/blog-page';
import { getAllPosts } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'All articles',
  description:
    'Every article by Rodrigo Oler in one list: supply chain security, backend engineering, AI coding tools, DeFi, frontend and macOS fixes.',
  path: '/blog/archive/',
  image: '/og-blog.jpg',
});

export default async function Page() {
  const posts = await getAllPosts();

  return <BlogArchivePage posts={posts} />;
}
