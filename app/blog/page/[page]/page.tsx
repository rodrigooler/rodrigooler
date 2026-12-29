import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { BlogIndexPage } from '@/components/blog-page';
import { getAllPosts, getAllTags, getPaginatedPosts } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo';
import { site } from '@/lib/site';

type Params = Promise<{ page: string }>;

export async function generateStaticParams() {
  const posts = await getAllPosts();
  const totalPages = Math.max(1, Math.ceil(posts.length / site.blog.perPage));

  return Array.from({ length: Math.max(0, totalPages - 1) }, (_, index) => ({
    page: String(index + 2),
  }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { page } = await params;
  return pageMetadata({
    title: `Engineering blog, page ${page}`,
    description: `Page ${page}. ${site.blog.description}`,
    path: `/blog/page/${page}/`,
    image: '/og-blog.jpg',
  });
}

export default async function Page({ params }: { params: Params }) {
  const { page } = await params;
  const pageNumber = Number(page);

  if (!Number.isInteger(pageNumber) || pageNumber < 2) {
    notFound();
  }

  const [allPosts, pageData, tags] = await Promise.all([
    getAllPosts(),
    getPaginatedPosts(pageNumber),
    getAllTags(),
  ]);

  if (pageNumber > pageData.totalPages) {
    notFound();
  }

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
        { label: `Page ${pageData.page}`, href: `/blog/page/${pageData.page}` },
      ]}
    />
  );
}
