import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Academic Project Program & Topic Selection Guidelines | Algoguido Technologies',
  description:
    'Explore project domains, 60+ suggested academic project topics, approval workflow, deliverables, and apply online with your HoD forwarding letter at Algoguido Technologies.',
  alternates: {
    canonical: '/academic-project',
  },
  openGraph: {
    title: 'Academic Project Program | Algoguido Technologies Private Limited',
    description:
      'Data Science, AI & Machine Learning, Network Security, and Web Technologies academic projects with supervisor approval and technical documentation.',
    url: 'https://algoguido.com/academic-project',
    type: 'website',
    images: [
      {
        url: '/academic-hero.jpg',
        width: 1200,
        height: 900,
        alt: 'Algoguido Technologies Academic Project Program',
      },
    ],
  },
};

export default function AcademicProjectLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'EducationalOrganization',
        '@id': 'https://algoguido.com/#organization',
        name: 'Algoguido Technologies Private Limited',
        url: 'https://algoguido.com',
        logo: 'https://algoguido.com/logo.png',
      },
      {
        '@type': 'Course',
        '@id': 'https://algoguido.com/academic-project/#program',
        name: 'Academic Project & Industrial Internship Program',
        description:
          'Structured academic project program covering Data Science & Analytics, Artificial Intelligence & Machine Learning, Network Security & Cyber Analytics, and Web Technologies.',
        provider: {
          '@id': 'https://algoguido.com/#organization',
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
