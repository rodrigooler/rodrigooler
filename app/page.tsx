import type { Metadata, Viewport } from 'next';

import { faq } from '@/components/film/content';
import { Film } from '@/components/film/film';
import { SeoJsonLd } from '@/components/seo-jsonld';
import { absoluteUrl, pageMetadata, personId } from '@/lib/seo';
import { site } from '@/lib/site';

export const metadata: Metadata = {
  ...pageMetadata({ title: site.title, description: site.description, path: '/' }),
  title: { absolute: site.title },
};

export const viewport: Viewport = {
  themeColor: '#060507',
};

const jsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'ProfilePage',
      '@id': `${site.url}/#webpage`,
      url: absoluteUrl('/'),
      name: site.title,
      mainEntity: { '@id': personId },
      isPartOf: { '@id': `${site.url}/#website` },
      inLanguage: 'en',
    },
    {
      '@type': 'FAQPage',
      '@id': `${site.url}/#faq`,
      mainEntity: faq.map((item) => ({
        '@type': 'Question',
        name: item.question,
        acceptedAnswer: { '@type': 'Answer', text: item.answer },
      })),
    },
  ],
};

export default function Page() {
  return (
    <>
      <SeoJsonLd data={jsonLd} />
      <Film />
    </>
  );
}
