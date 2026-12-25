import type { Metadata } from 'next';
import Link from 'next/link';
import FloatingSectionNav from '@/components/FloatingSectionNav';
import {
  ArrowRight,
  Award,
  BarChart3,
  Brain,
  Building2,
  CheckCircle2,
  Cpu,
  Database,
  HelpCircle,
  Layers,
  MessageSquare,
  Server,
  ShieldCheck,
  Sparkles,
  Stethoscope,
  TrendingUp,
} from 'lucide-react';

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

const ROI_PLATFORMS = [
  {
    name: 'eduAI365',
    category: 'AI-First Educational ERP',
    icon: Building2,
    metric: '70% Faster Campus Workflows',
    summary:
      'End-to-end academic, admissions, attendance, examination, and fee automation built for universities and colleges across Assam and Northeast India.',
  },
  {
    name: 'LeadGrowAI',
    category: 'AI Sales Funnel Acceleration CRM',
    icon: TrendingUp,
    metric: '30%+ Higher Lead Conversion',
    summary:
      'Automated lead scoring, multi-channel follow-ups, and pipeline intelligence that turn raw inquiries into qualified enterprise deals.',
  },
  {
    name: 'LeadFinder',
    category: 'B2B Lead Generation & SEO Audit',
    icon: BarChart3,
    metric: '10x Faster Market Discovery',
    summary:
      'AI-powered B2B prospect discovery, live SERP & technical SEO auditing, and automated pitch generation for growth teams and agencies.',
  },
  {
    name: 'NidanPolyclinic',
    category: 'Smart Healthcare & Clinic Platform',
    icon: Stethoscope,
    metric: '60% Less Front-Desk Admin',
    summary:
      'Digital patient scheduling, diagnostics tracking, EHR workflows, and automated WhatsApp appointment reminders tailored for polyclinics.',
  },
  {
    name: 'AlgoDatacenter',
    category: 'High-Availability Cloud & AI Infra',
    icon: Server,
    metric: '99.9% Uptime & Local Speed',
    summary:
      'Resilient containerized hosting, clustered PostgreSQL/Redis data tiers, and low-latency AI inference infrastructure for mission-critical apps.',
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
    <main className="min-h-screen bg-white dark:bg-navy-950 text-slate-900 dark:text-slate-100">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceSchema) }}
      />

      {/* Hero Section */}
      <section id="overview" className="relative py-16 md:py-24 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-36 border-b border-slate-200/70 dark:border-white/10 bg-gradient-to-b from-slate-50 to-white dark:from-navy-950 dark:to-navy-900/60">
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
            <strong>data analytics consulting across Northeast India</strong>—helping decision-makers cut manual operations by up to 60%, accelerate sales pipelines, and boost revenue growth by 30%.
          </p>

          {/* USP Differentiation Bullet List */}
          <ul className="flex flex-col gap-2 text-xs sm:text-sm text-slate-700 dark:text-slate-200 max-w-2xl">
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900 dark:text-white">In-House AI Research Labs:</strong> Custom LLMs, RAG pipelines &amp; multi-agent systems engineered in Guwahati.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900 dark:text-white">Rapid SaaS Rollout (4–6 Weeks):</strong> Launch production web apps &amp; CRM/ERP integrations without multi-quarter delays.
              </span>
            </li>
            <li className="flex items-start gap-2">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900 dark:text-white">Proven Business ROI:</strong> Powering live platforms (<strong>eduAI365</strong>, <strong>LeadGrowAI</strong>, <strong>LeadFinder</strong>, <strong>NidanPolyclinic</strong>, <strong>AlgoDatacenter</strong>).
              </span>
            </li>
          </ul>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4 pt-2">
            <Link
              href="/#contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#0052cc] hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider px-7 py-4 shadow-md transition-colors"
            >
              Get Our Free AI Consultation <ArrowRight className="h-4 w-4" />
            </Link>
            <span className="inline-flex items-center gap-1.5 px-3.5 py-3 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25 text-[11px] font-bold">
              <ShieldCheck className="h-4 w-4 shrink-0" /> 100% NDA Protected • Same-Day Reply
            </span>
            <a
              href="https://wa.me/918638526521?text=Hi%2C%20I%27d%20like%20to%20discuss%20Enterprise%20AI%20Development%20Services."
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider px-6 py-4 shadow-md transition-colors"
            >
              <MessageSquare className="h-4 w-4" /> Chat on WhatsApp
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0052cc]/10 text-[#0052cc] dark:text-blue-400 border border-[#0052cc]/20">
              <Award className="h-3.5 w-3.5" /> UDYAM Registered MSME
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0052cc]" /> ISO-Aligned Security
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
              Direct Call: <a href="tel:+916003526521" className="font-bold text-[#0052cc] dark:text-blue-400 hover:underline">+91-6003526521</a>
            </span>
          </div>
        </div>
      </section>

      {/* Proven Business ROI Showcase */}
      <section id="roi" className="py-14 md:py-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-36 border-b border-slate-200/70 dark:border-white/10 bg-slate-50/70 dark:bg-navy-900/20">
        <div className="max-w-5xl mx-auto">
          <div className="mb-10">
            <span className="text-xs font-extrabold uppercase tracking-widest text-[#0052cc] dark:text-blue-400">
              Production Case Studies &amp; Live Platforms
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-2">
              Proven Business ROI Across 5 Live Enterprise Platforms
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
              Every system we architect is backed by real-world production deployments serving education, B2B sales, healthcare, and cloud infrastructure across Assam and Northeast India.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ROI_PLATFORMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.name}
                  className="rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-navy-950/80 p-6 shadow-sm flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="h-10 w-10 rounded-xl bg-[#0052cc]/10 text-[#0052cc] dark:text-blue-400 flex items-center justify-center">
                        <Icon className="h-5 w-5" />
                      </span>
                      <span className="text-[11px] font-extrabold px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-700 dark:text-emerald-400">
                        {item.metric}
                      </span>
                    </div>
                    <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white">
                      {item.name}
                    </h3>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-[#0052cc] dark:text-blue-400 mt-0.5">
                      {item.category}
                    </p>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-3">
                      {item.summary}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Sections */}
      <section className="py-14 md:py-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-36">
        <div className="max-w-5xl mx-auto grid gap-10">
          <div id="why-guwahati" className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-6 sm:p-8 bg-slate-50/60 dark:bg-navy-900/40">
            <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white mb-3 flex items-center gap-2.5">
              <Brain className="h-6 w-6 text-[#0052cc]" /> Why Choose Enterprise AI Development in Guwahati?
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Partnering with a local engineering hub in Guwahati gives organizations across Assam, Shillong, Dibrugarh, Jorhat, Tura, Dhubri, and Goalpara direct access to senior AI engineers, on-site discovery workshops, and dedicated post-launch support without offshore time-zone delays.
            </p>
          </div>

          <div id="process" className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-6 sm:p-8 bg-slate-50/60 dark:bg-navy-900/40">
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
                  Hardened cloud rollout on AlgoDatacenter/AWS, ISO-aligned security controls, and team training.
                </p>
              </div>
            </div>
          </div>

          <div id="solutions" className="grid md:grid-cols-2 gap-6">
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
                    <strong>B2B Sales &amp; SEO:</strong> LeadGrowAI CRM &amp; LeadFinder intelligence.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>
                    <strong>Healthcare &amp; Cloud:</strong> NidanPolyclinic &amp; AlgoDatacenter infrastructure.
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

          {/* Visible FAQ Section (Synced with FAQPage JSON-LD) */}
          <div id="faq" className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-6 sm:p-8 bg-white dark:bg-navy-900/40">
            <h2 className="font-display font-extrabold text-2xl text-slate-900 dark:text-white mb-6 flex items-center gap-2.5">
              <HelpCircle className="h-6 w-6 text-[#0052cc]" /> Frequently Asked Questions About Enterprise AI Development
            </h2>
            <div className="grid gap-4">
              {FAQS.map((faq) => (
                <div
                  key={faq.q}
                  className="rounded-xl border border-slate-200/70 dark:border-white/10 bg-slate-50/70 dark:bg-navy-950/60 p-5"
                >
                  <h3 className="font-bold text-sm sm:text-base text-slate-900 dark:text-white">
                    {faq.q}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-2">
                    {faq.a}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Internal Links to Research, Blog & Training */}
          <div id="insights" className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-6 sm:p-8 bg-slate-50/60 dark:bg-navy-900/40">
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
              <Link
                href="/industrial-training"
                className="px-4 py-2 rounded-lg bg-white dark:bg-navy-950 border border-slate-200 dark:border-white/10 text-[#0052cc] dark:text-blue-400 hover:underline"
              >
                Industrial AI &amp; SaaS Training →
              </Link>
            </div>
          </div>

          {/* Bottom Conversion CTA Banner */}
          <div className="rounded-2xl bg-gradient-to-r from-[#0052cc] to-indigo-700 text-white p-8 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl">
            <div className="max-w-xl">
              <p className="text-xs font-extrabold uppercase tracking-widest text-blue-200">
                Start Your Digital Transformation in Guwahati &amp; Northeast India
              </p>
              <h2 className="font-display font-extrabold text-2xl sm:text-3xl mt-1">
                Ready to Build Your Custom Enterprise AI Platform?
              </h2>
              <p className="text-xs sm:text-sm text-blue-100 mt-2 leading-relaxed">
                Get a tailored architecture roadmap, timeline, and ROI estimate from our Guwahati engineering team—100% NDA protected with same-day response.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href="/#contact"
                className="inline-flex items-center gap-2 rounded-xl bg-white text-[#0052cc] font-bold text-xs uppercase tracking-wider px-6 py-3.5 shadow-md hover:bg-blue-50 transition-colors"
              >
                Get Our Free AI Consultation <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="https://wa.me/918638526521?text=Hi%2C%20I%27d%20like%20to%20book%20a%20Free%20AI%20Consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 shadow-md transition-colors"
              >
                <MessageSquare className="h-4 w-4" /> WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      </section>

      <FloatingSectionNav
        sections={[
          { id: 'overview', label: 'Overview' },
          { id: 'roi', label: 'Proven Business ROI' },
          { id: 'why-guwahati', label: 'Why Guwahati' },
          { id: 'process', label: 'Delivery Process' },
          { id: 'solutions', label: 'AI Solutions' },
          { id: 'faq', label: 'FAQ' },
          { id: 'insights', label: 'Insights' },
        ]}
      />
    </main>
  );
}
