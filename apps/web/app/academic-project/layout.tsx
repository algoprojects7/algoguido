import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Academic Project Development Services in Guwahati & Northeast India | Algoguido',
  description:
    'Get expert guidance on academic project topics, domains, approval workflow, and deliverables. Apply now and boost your career. Contact us today!',
  keywords: [
    'Academic Project Development Services',
    'Academic Projects in Guwahati',
    'Engineering Projects',
    'MCA Projects',
    'BTech Projects',
    'Academic Internship',
    'Algoguido Technologies',
    'Northeast India',
  ],
  alternates: {
    canonical: '/academic-project',
  },
  openGraph: {
    title: 'Academic Project Development Services in Guwahati & Northeast India | Algoguido',
    description:
      'Get expert guidance on academic project topics, domains, approval workflow, and deliverables. Apply now and boost your career. Contact us today!',
    url: 'https://algoguido.com/academic-project',
    type: 'website',
    images: [
      {
        url: '/academic-hero.jpg',
        width: 1200,
        height: 900,
        alt: 'Academic Project Development Services in Guwahati & Northeast India | Algoguido',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Academic Project Development Services in Guwahati & Northeast India | Algoguido',
    description:
      'Get expert guidance on academic project topics, domains, approval workflow, and deliverables. Apply now and boost your career. Contact us today!',
    images: ['/academic-hero.jpg'],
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
        name: 'Academic Project Development Services & Academic Internship',
        description:
          'Academic Project Development Services in Guwahati & Northeast India for Engineering, BTech, and MCA projects across Data Science, AI & Machine Learning, Network Security, and Web Technologies.',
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
