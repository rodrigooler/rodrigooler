import type { Metadata } from 'next';

import { BlogIndexPage } from '@/components/blog-page';
import { getAllPosts, getAllTags, getPaginatedPosts } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = pageMetadata({
  title: site.blog.title,
  description: site.blog.description,
  path: '/blog/',
  image: '/og-blog.jpg',
});

export default async function Page() {
  const [allPosts, pageData, tags] = await Promise.all([getAllPosts(), getPaginatedPosts(1), getAllTags()]);

  return (
    <BlogIndexPage
      posts={pageData.posts}
      latestPosts={allPosts.slice(0, 4)}
      tags={tags}
      currentPage={pageData.page}
      totalPages={pageData.totalPages}
      totalPosts={pageData.totalPosts}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Blog', href: '/blog' },
      ]}
    />
  );
}
