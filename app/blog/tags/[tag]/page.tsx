import type { Metadata } from 'next';
import { notFound } from 'next/navigation';

import { BlogTagPage } from '@/components/blog-page';
import { getAllTags, getPostsByTag, slugifyTag, tagFromSlug } from '@/lib/blog';
import { pageMetadata } from '@/lib/seo';

type Params = Promise<{ tag: string }>;

export async function generateStaticParams() {
  const tags = await getAllTags();
  return tags.map((item) => ({ tag: slugifyTag(item.tag) }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { tag } = await params;
  const tags = await getAllTags();
  const label = tagFromSlug(tag, tags);

  const posts = await getPostsByTag(label);

  return {
    ...pageMetadata({
      title: `Articles about ${label}`,
      description: `Articles about ${label} by Rodrigo Oler, CTO and software engineer, including "${posts[0]?.title}".`,
      path: `/blog/tags/${slugifyTag(label)}/`,
      image: '/og-blog.jpg',
    }),
    // A tag with one post repeats that post. scripts/generate-seo.mjs keeps the same pages out of the sitemap.
    robots: posts.length > 1 ? undefined : { index: false, follow: true },
  };
}

export default async function Page({ params }: { params: Params }) {
  const { tag } = await params;
  const tags = await getAllTags();
  const tagLabel = tagFromSlug(tag, tags);
  const posts = await getPostsByTag(tagLabel);

  if (!posts.length) {
    notFound();
  }

  return (
    <BlogTagPage
      posts={posts}
      tagLabel={tagLabel}
      breadcrumbs={[
        { label: 'Home', href: '/' },
        { label: 'Blog', href: '/blog' },
        { label: tagLabel, href: `/blog/tags/${slugifyTag(tagLabel)}` },
      ]}
    />
  );
}
