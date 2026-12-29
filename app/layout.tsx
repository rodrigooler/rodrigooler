import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';

import { SeoJsonLd } from '@/components/seo-jsonld';
import { absoluteUrl, personId } from '@/lib/seo';
import { site } from '@/lib/site';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.title,
    template: `%s · ${site.name}`,
  },
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  publisher: site.name,
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48' },
      { url: '/favicon.svg', type: 'image/svg+xml' },
    ],
    apple: '/apple-touch-icon.png',
  },
  manifest: '/site.webmanifest',
};

export const viewport: Viewport = {
  themeColor: '#04060d',
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Person',
      '@id': personId,
      name: site.name,
      alternateName: 'Rodrigo Oler Batista Silva',
      jobTitle: 'CTO & Software Engineer',
      description: site.description,
      url: absoluteUrl('/'),
      image: site.avatar,
      sameAs: [site.github, site.linkedin, 'https://dev.to/oler'],
      worksFor: [
        { '@type': 'Organization', name: 'PrismaPay' },
        { '@type': 'Organization', name: 'Clarian Finance' },
      ],
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Unifran' },
      address: { '@type': 'PostalAddress', addressLocality: 'São Paulo', addressCountry: 'BR' },
      knowsLanguage: ['pt-BR', 'en'],
      knowsAbout: [...site.focus, ...site.stack],
    },
    {
      '@type': 'WebSite',
      '@id': `${site.url}/#website`,
      url: absoluteUrl('/'),
      name: site.name,
      description: site.description,
      publisher: { '@id': personId },
      inLanguage: 'en',
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body className="text-white antialiased">
        <SeoJsonLd data={personJsonLd} />
        <script async src="https://plausible.io/js/pa-ovVSeh0_C8S1Oi32J6kuU.js" />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.plausible=window.plausible||function(){(plausible.q=plausible.q||[]).push(arguments)},plausible.init=plausible.init||function(i){plausible.o=i||{}};
              plausible.init()
            `,
          }}
        />
        {children}
      </body>
    </html>
  );
}
