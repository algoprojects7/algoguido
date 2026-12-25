import type { Metadata } from 'next';
import EnterpriseAIDevelopmentClient from '@/components/EnterpriseAIDevelopmentClient';

export const metadata: Metadata = {
  title: 'Enterprise AI Development in Guwahati | Algoguido',
  description:
    'Enterprise AI development in Guwahati, custom AI SaaS solutions, CRM/ERP integration & data analytics across Northeast India. Cut costs 60% & boost revenue 30%.',
  keywords: [
    'enterprise AI development services',
    'enterprise AI development Guwahati',
    'custom AI SaaS solutions Guwahati',
    'AI modernization for enterprises',
    'enterprise CRM ERP integration',
    'data analytics consulting Northeast India',
    'digital transformation services Assam',
    'eduAI365',
    'LeadGrowAI',
    'LeadFinder',
    'NidanPolyclinic',
    'AlgoDatacenter',
    'Algoguido Technologies',
  ],
  alternates: {
    canonical: '/enterprise-ai-development',
  },
  openGraph: {
    type: 'website',
    url: 'https://algoguido.com/enterprise-ai-development',
    title: 'Enterprise AI Development in Guwahati | Algoguido',
    description:
      'Custom AI SaaS solutions, AI modernization, CRM/ERP integration & data analytics in Guwahati, Assam & Northeast India. Get our free AI consultation.',
    images: ['/hero-image.png'],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Enterprise AI Development in Guwahati | Algoguido',
    description:
      'Enterprise AI development, custom SaaS, CRM/ERP integration & data analytics in Guwahati, Assam. Get our free AI consultation today.',
    images: ['/hero-image.png'],
  },
};

const FAQS = [
  {
    q: 'What is enterprise AI development and how does it benefit my business?',
    a: "Enterprise AI development is the custom design, integration, and deployment of machine learning, LLM, and automation systems tailored to your organization's workflows and data. It eliminates repetitive manual work, integrates seamlessly with your existing ERP/CRM tools, and delivers measurable ROI through faster decision-making, lower operational costs, and scalable revenue growth.",
  },
  {
    q: 'What is the typical timeline for enterprise AI development?',
    a: 'Our structured 3-phase delivery model runs Discovery & Architecture in 2–4 weeks, Custom AI Prototyping & Integration in 4–6 weeks, and Production Deployment & Team Training in 6–8 weeks—giving you a working SaaS or AI MVP without multi-quarter delays.',
  },
  {
    q: 'How do you ensure data security and compliance in AI projects?',
    a: 'We enforce ISO-aligned security practices, end-to-end TLS/AES encryption, role-based access control (RBAC), and strict local data residency policies across India and private cloud deployments.',
  },
  {
    q: 'Can Algoguido integrate AI solutions with existing ERP/CRM systems?',
    a: 'Yes. Our enterprise CRM ERP integration framework connects LLMs, RAG knowledge bases, and predictive analytics directly with existing ERP, CRM, billing, and clinical databases—proven across eduAI365, LeadGrowAI, and NidanPolyclinic.',
  },
];

const serviceSchema = {
  '@context': 'https://schema.org',
  '@graph': [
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
          name: 'Enterprise AI Development Services',
          item: 'https://algoguido.com/enterprise-ai-development',
        },
      ],
    },
    {
      '@type': 'Service',
      '@id': 'https://algoguido.com/enterprise-ai-development#service',
      name: 'Enterprise AI Development Services',
      serviceType: 'Enterprise AI & Custom SaaS Development',
      provider: {
        '@id': 'https://algoguido.com/#localbusiness',
      },
      areaServed: [
        'Guwahati',
        'Assam',
        'Shillong',
        'Tura',
        'Dibrugarh',
        'Jorhat',
        'Dhubri',
        'Goalpara',
        'Mankachar',
        'Northeast India',
        'India',
      ],
      description:
        'End-to-end enterprise AI development services, custom AI SaaS solutions in Guwahati, AI modernization for enterprises, and CRM/ERP integration.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.q,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.a,
        },
      })),
    },
    {
      '@type': 'Review',
      itemReviewed: {
        '@id': 'https://algoguido.com/enterprise-ai-development#service',
      },
      author: {
        '@type': 'Organization',
        name: 'Regional Higher Education & Healthcare Partners (Assam)',
      },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: '5',
        bestRating: '5',
      },
      reviewBody:
        'Algoguido modernized our operations with eduAI365 ERP, LeadGrowAI, and automated analytics dashboards, cutting manual reporting time by over 60%.',
    },
  ],
};

export default function EnterpriseAIDevelopmentPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />
      <EnterpriseAIDevelopmentClient faqs={FAQS} />
    </>
  );
}
