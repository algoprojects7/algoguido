import type { Metadata } from 'next';
import { Noto_Sans_Bengali } from 'next/font/google';

const notoSansBengali = Noto_Sans_Bengali({
  subsets: ['bengali'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-bengali',
  display: 'swap',
});

const getMetadataBase = () => {
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return new URL(`https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`);
  }
  if (process.env.VERCEL_URL) {
    return new URL(`https://${process.env.VERCEL_URL}`);
  }
  return new URL('https://algoguido.com');
};

const CANONICAL_URL =
  'https://algoguido.com/blog/ai-and-robotics-2027-how-humanity-can-adapt';
const TITLE = 'AI and Robotics Impact on Jobs: 2027 Survival Blueprint';
const DESCRIPTION =
  'AI and robotics progress is accelerating 10x faster. Discover how automation threatens jobs, developing nations, and education — and the urgent 3-step blueprint to adapt now.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'AI and robotics impact on jobs',
    'future of work 2027',
    'AI job displacement',
    'automation in developing countries',
    'how to survive AI automation',
    'human vs AI',
    'Artificial Intelligence',
    'Robotics',
    'Future of Work',
    'Automation',
    'Global Economy',
    'Algoguido Technologies',
  ],
  authors: [{ name: 'Dr. Mostaque Hassan, PhD' }],
  category: 'Future of Work & Technology',
  metadataBase: getMetadataBase(),
  alternates: {
    canonical: CANONICAL_URL,
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: CANONICAL_URL,
    siteName: 'Algoguido Technologies',
    images: [
      {
        url: 'https://algoguido.com/blog/ai_robotics_2027_hero.png',
        secureUrl: 'https://algoguido.com/blog/ai_robotics_2027_hero.png',
        width: 2400,
        height: 1260,
        alt: `${TITLE} — Algoguido Technologies`,
        type: 'image/png',
      },
    ],
    type: 'article',
    locale: 'en_IN',
    authors: ['Dr. Mostaque Hassan, PhD'],
    publishedTime: '2026-12-29T00:00:00.000Z',
    modifiedTime: '2026-12-29T00:00:00.000Z',
    section: 'Future of Work & Technology',
    tags: [
      'Artificial Intelligence',
      'Robotics',
      'Future of Work',
      'Automation',
      'Global Economy',
      'Algoguido Technologies',
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: TITLE,
    description: DESCRIPTION,
    images: ['/blog/ai_robotics_2027_hero.png'],
    site: '@algoguido',
  },
};

const blogSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'BlogPosting',
      '@id': `${CANONICAL_URL}#article`,
      headline: TITLE,
      description: DESCRIPTION,
      image: 'https://algoguido.com/blog/ai_robotics_2027_hero.png',
      datePublished: '2026-12-29T00:00:00.000Z',
      dateModified: '2026-12-29T00:00:00.000Z',
      author: {
        '@type': 'Person',
        name: 'Dr. Mostaque Hassan, PhD',
        jobTitle: 'Founder & Director',
        worksFor: {
          '@type': 'Organization',
          name: 'Algoguido Technologies Private Limited',
          url: 'https://algoguido.com',
        },
      },
      publisher: {
        '@type': 'Organization',
        name: 'Algoguido Technologies Private Limited',
        url: 'https://algoguido.com',
        logo: {
          '@type': 'ImageObject',
          url: 'https://algoguido.com/logo.png',
        },
      },
      mainEntityOfPage: {
        '@type': 'WebPage',
        '@id': CANONICAL_URL,
      },
      articleSection: 'Future of Work & Technology',
      keywords:
        'AI and robotics impact on jobs, future of work 2027, AI job displacement, automation in developing countries, how to survive AI automation, human vs AI',
      inLanguage: 'en-IN',
    },
    {
      '@type': 'FAQPage',
      '@id': `${CANONICAL_URL}#faq`,
      mainEntity: [
        {
          '@type': 'Question',
          name: 'Will AI and robotics replace all human jobs by 2027?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Not all jobs will vanish overnight, but routine cognitive and repetitive physical roles face rapid displacement over the next 2–3 years. Jobs requiring human accountability, physical adaptability, empathy, and AI orchestration will remain essential.',
          },
        },
        {
          '@type': 'Question',
          name: 'What skills cannot be replaced by AI and automation?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Skills rooted in moral accountability, emotional intelligence, complex leadership, hands-on trades, community trust, and strategic AI direction are the hardest for machines to replicate.',
          },
        },
        {
          '@type': 'Question',
          name: 'How can developing countries prepare for the 2027 AI wave?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Developing nations should urgently invest in open-source AI access, practical digital upskilling, entrepreneurship-focused education reform, and social safety nets funded by productivity gains before mass unemployment hits.',
          },
        },
      ],
    },
    {
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: 'https://algoguido.com',
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: 'Blog',
          item: 'https://algoguido.com/#blog',
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: TITLE,
          item: CANONICAL_URL,
        },
      ],
    },
  ],
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className={notoSansBengali.variable}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />
      {children}
    </div>
  );
}
