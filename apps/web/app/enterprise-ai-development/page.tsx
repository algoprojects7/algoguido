import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Brain,
  CheckCircle2,
  Cpu,
  Database,
  Layers,
  MessageSquare,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';

export const metadata: Metadata = {
  title: 'Enterprise AI Development Services in Guwahati | Algoguido Technologies',
  description:
    'Custom AI SaaS solutions, AI modernization for enterprises, CRM/ERP integration, and data analytics consulting in Guwahati, Assam & Northeast India. Get a free AI consultation.',
  keywords: [
    'enterprise AI development services',
    'custom AI SaaS solutions Guwahati',
    'AI modernization for enterprises',
    'enterprise CRM ERP integration',
    'data analytics consulting Northeast India',
    'digital transformation services Assam',
    'Algoguido Technologies',
  ],
  alternates: {
    canonical: '/enterprise-ai-development',
  },
  openGraph: {
    type: 'website',
    url: 'https://algoguido.com/enterprise-ai-development',
    title: 'Enterprise AI Development Services in Guwahati | Algoguido Technologies',
    description:
      'Custom AI SaaS solutions, AI modernization, CRM/ERP integration, and data analytics consulting across Guwahati, Assam & Northeast India.',
    images: ['/hero-image.png'],
  },
};

const serviceSchema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Service',
      '@id': 'https://algoguido.com/enterprise-ai-development#service',
      name: 'Enterprise AI Development Services',
      serviceType: 'Enterprise AI & Custom SaaS Development',
      provider: {
        '@id': 'https://algoguido.com/#localbusiness',
      },
      areaServed: ['Guwahati', 'Assam', 'Shillong', 'Dibrugarh', 'Jorhat', 'Northeast India', 'India'],
      description:
        'End-to-end enterprise AI development services, custom AI SaaS solutions in Guwahati, AI modernization for enterprises, and CRM/ERP integration.',
    },
    {
      '@type': 'FAQPage',
      mainEntity: [
        {
          '@type': 'Question',
          name: 'What is enterprise AI development and how does it benefit my business?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: "Enterprise AI development is the custom design, integration, and deployment of machine learning, LLM, and automation systems tailored to your organization's workflows and data. It eliminates repetitive manual work, integrates seamlessly with your existing ERP/CRM tools, and delivers measurable ROI through faster decision-making, lower operational costs, and scalable revenue growth.",
          },
        },
        {
          '@type': 'Question',
          name: 'What is the typical timeline for enterprise AI development?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Discovery & Architecture takes 2–4 weeks, Prototyping & Integration takes 4–6 weeks, and Production Deployment & Team Training takes 6–8 weeks.',
          },
        },
        {
          '@type': 'Question',
          name: 'How do you ensure data security and compliance in AI projects?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'We enforce ISO-aligned security practices, end-to-end encryption, role-based access control, and local data residency policies.',
          },
        },
        {
          '@type': 'Question',
          name: 'Can Algoguido integrate AI solutions with existing ERP/CRM systems?',
          acceptedAnswer: {
            '@type': 'Answer',
            text: 'Yes. Our enterprise CRM ERP integration framework connects LLMs, RAG pipelines, and predictive analytics directly with existing ERP, CRM, and database systems.',
          },
        },
      ],
    },
    {
      '@type': 'Review',
      itemReviewed: {
        '@id': 'https://algoguido.com/enterprise-ai-development#service',
      },
      author: {
        '@type': 'Organization',
        name: 'Regional Higher Education & Enterprise Partners (Assam)',
      },
      reviewRating: {
        '@type': 'Rating',
        ratingValue: '5',
        bestRating: '5',
      },
      reviewBody:
        'Algoguido modernized our campus and operations workflow with eduAI365 ERP and automated analytics dashboards, cutting manual reporting time significantly.',
    },
  ],
};

export default function EnterpriseAIDevelopmentPage() {
  return (
    <main className="min-h-screen bg-white dark:bg-navy-950 text-slate-900 dark:text-slate-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Hero Section */}
      <section className="relative py-16 md:py-24 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-36 border-b border-slate-200/70 dark:border-white/10 bg-gradient-to-b from-slate-50 to-white dark:from-navy-950 dark:to-navy-900/60">
        <div className="max-w-5xl mx-auto flex flex-col gap-6">
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-[#0052cc] dark:text-blue-400 uppercase tracking-widest">
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span>Enterprise AI Development Services</span>
          </div>

          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0052cc]/10 text-[#0052cc] dark:text-blue-400 text-xs font-extrabold uppercase tracking-wider w-fit">
            <Sparkles className="h-3.5 w-3.5" /> Guwahati, Assam &amp; Northeast India
          </span>

          <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl lg:text-6xl leading-[1.08] tracking-tight text-slate-900 dark:text-white">
            Enterprise AI Development Services in{' '}
            <span className="bg-gradient-to-r from-[#0052cc] via-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
              Guwahati &amp; Northeast India
            </span>
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed">
            Algoguido Technologies delivers <strong>enterprise AI development services</strong>,{' '}
            <strong>custom AI SaaS solutions in Guwahati</strong>, and{' '}
            <strong>data analytics consulting across Northeast India</strong>—helping enterprises, universities, and government bodies modernize legacy workflows with measurable ROI.
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0052cc] hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider px-7 py-4 shadow-md transition-colors"
            >
              Get Our Free AI Consultation <ArrowRight className="h-4 w-4" />
            </Link>
            <a
              href="https://wa.me/918638526521?text=Hi%2C%20I%27d%20like%20to%20discuss%20Enterprise%20AI%20Development%20Services."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider px-7 py-4 shadow-md transition-colors"
            >
              <MessageSquare className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Core Sections */}
      <section className="py-14 md:py-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-36">
        <div className="max-w-5xl mx-auto grid gap-10">
          <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-6 sm:p-8 bg-slate-50/60 dark:bg-navy-900/40">
            <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white mb-3 flex items-center gap-2.5">
              <Brain className="h-6 w-6 text-[#0052cc]" /> Why Choose Enterprise AI Development in Guwahati?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Partnering with a local engineering hub in Guwahati gives organizations across Assam, Shillong, Dibrugarh, Jorhat, and Tura direct access to senior AI engineers, on-site discovery workshops, and dedicated post-launch support without offshore time-zone delays.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-6 sm:p-8 bg-slate-50/60 dark:bg-navy-900/40">
            <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white mb-4 flex items-center gap-2.5">
              <Layers className="h-6 w-6 text-[#0052cc]" /> Our End-to-End AI &amp; SaaS Development Process
            </h2>
            <div className="grid sm:grid-cols-3 gap-4 text-sm">
              <div className="p-4 rounded-xl bg-white dark:bg-navy-950 border border-slate-200/70 dark:border-white/10">
                <p className="font-extrabold text-[#0052cc]">1. Discovery (2–4 Weeks)</p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  Data readiness audit, LLM/RAG architecture blueprint, and ROI scoping.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-navy-950 border border-slate-200/70 dark:border-white/10">
                <p className="font-extrabold text-[#0052cc]">2. Prototyping (4–6 Weeks)</p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  Custom AI SaaS MVP, agentic workflows, and enterprise CRM ERP integration.
                </p>
              </div>
              <div className="p-4 rounded-xl bg-white dark:bg-navy-950 border border-slate-200/70 dark:border-white/10">
                <p className="font-extrabold text-[#0052cc]">3. Deployment (6–8 Weeks)</p>
                <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                  Hardened cloud rollout, ISO-aligned security controls, and team training.
                </p>
              </div>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-6 sm:p-8 bg-white dark:bg-navy-900/40">
              <h2 className="font-display font-extrabold text-xl text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <Cpu className="h-5 w-5 text-[#0052cc]" /> Industry-Specific AI Solutions for the Northeast
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Education:</strong> eduAI365 ERP for universities &amp; colleges.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Sales &amp; HR:</strong> LeadGrowAI CRM &amp; Apply4Jobs semantic matching.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Analytics &amp; Governance:</strong> Data analytics consulting Northeast India.
                  </span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-6 sm:p-8 bg-white dark:bg-navy-900/40">
              <h2 className="font-display font-extrabold text-xl text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <Database className="h-5 w-5 text-[#0052cc]" /> Key Benefits of AI Modernization for Enterprises
              </h2>
              <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                <li className="flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#0052cc] shrink-0 mt-0.5" />
                  <span>60–80% faster reporting through automated BI &amp; RAG pipelines.</span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#0052cc] shrink-0 mt-0.5" />
                  <span>Seamless enterprise CRM ERP integration without replacing legacy DBs.</span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="h-4 w-4 text-[#0052cc] shrink-0 mt-0.5" />
                  <span>Local data residency and ISO-aligned encryption standards.</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Internal Links to Research & Blog */}
          <div className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-6 sm:p-8 bg-slate-50/60 dark:bg-navy-900/40">
            <h2 className="font-display font-extrabold text-xl text-slate-900 dark:text-white mb-3">
              AI Research &amp; Innovation Labs Insights
            </h2>
            <div className="flex flex-wrap gap-3 text-xs font-bold">
              <Link
                href="/blog/future-of-ai-in-enterprise"
                className="px-4 py-2 rounded-lg bg-white dark:bg-navy-950 border border-slate-200 dark:border-white/10 text-[#0052cc] dark:text-blue-400 hover:underline"
              >
                The Future of AI in Enterprise Solutions →
              </Link>
              <Link
                href="/blog/data-analytics-basic-need"
                className="px-4 py-2 rounded-lg bg-white dark:bg-navy-950 border border-slate-200 dark:border-white/10 text-[#0052cc] dark:text-blue-400 hover:underline"
              >
                Why Data Analytics Is a Basic Need →
              </Link>
              <Link
                href="/blog/low-cost-lead-generation"
                className="px-4 py-2 rounded-lg bg-white dark:bg-navy-950 border border-slate-200 dark:border-white/10 text-[#0052cc] dark:text-blue-400 hover:underline"
              >
                Low-Cost AI Lead Generation →
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
