import type { Metadata } from 'next';

import { Cv } from '@/components/cv/cv';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'CV: CTO & Software Engineer, Payments & Fintech',
  description:
    'CV of Rodrigo Oler, CTO and software engineer. Payments at PrismaPay, Clarian Finance, Onda Finance and Brokerse. Works with TypeScript (Bun), Rust and Blood.',
  path: '/cv/',
  image: '/og-cv.jpg',
});

export default function Page() {
  return <Cv />;
}
