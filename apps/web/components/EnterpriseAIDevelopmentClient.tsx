'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion as originalMotion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Award,
  BarChart3,
  Brain,
  Building2,
  CheckCircle2,
  ChevronDown,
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
import FloatingSectionNav from '@/components/FloatingSectionNav';

const motion = originalMotion as any;

export interface FAQItem {
  q: string;
  a: string;
}

const ROI_PLATFORMS = [
  {
    name: 'eduAI365',
    category: 'AI-First Educational ERP',
    icon: Building2,
    logo: '/logos/eduai365.jpg',
    metric: '70% Faster Campus Workflows',
    summary:
      'End-to-end academic, admissions, attendance, examination, and fee automation built for universities and colleges across Assam and Northeast India.',
  },
  {
    name: 'LeadGrowAI',
    category: 'AI Sales Funnel Acceleration CRM',
    icon: TrendingUp,
    logo: '/logos/leadgrowai.png',
    metric: '30%+ Higher Lead Conversion',
    summary:
      'Automated lead scoring, multi-channel follow-ups, and pipeline intelligence that turn raw inquiries into qualified enterprise deals.',
  },
  {
    name: 'LeadFinder',
    category: 'B2B Lead Generation & SEO Audit',
    icon: BarChart3,
    logo: '/logos/leadfinder.png',
    metric: '10x Faster Market Discovery',
    summary:
      'AI-powered B2B prospect discovery, live SERP & technical SEO auditing, and automated pitch generation for growth teams and agencies.',
  },
  {
    name: 'NidanPolyclinic',
    category: 'Smart Healthcare & Clinic Platform',
    icon: Stethoscope,
    logo: '/logos/nidanpolyclinic.png',
    metric: '60% Less Front-Desk Admin',
    summary:
      'Digital patient scheduling, diagnostics tracking, EHR workflows, and automated WhatsApp appointment reminders tailored for polyclinics.',
  },
  {
    name: 'AlgoDatacenter',
    category: 'High-Availability Cloud & AI Infra',
    icon: Server,
    logo: '/logos/algodatacenter.png',
    metric: '99.9% Uptime & Local Speed',
    summary:
      'Resilient containerized hosting, clustered PostgreSQL/Redis data tiers, and low-latency AI inference infrastructure for mission-critical apps.',
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { type: 'spring', stiffness: 260, damping: 24 },
  },
};

const cardRevealVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.06,
      type: 'spring',
      stiffness: 240,
      damping: 24,
    },
  }),
};

export default function EnterpriseAIDevelopmentClient({ faqs }: { faqs: FAQItem[] }) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  return (
    <main className="min-h-screen bg-white dark:bg-navy-950 text-slate-900 dark:text-slate-100 pb-20 sm:pb-12 overflow-x-hidden">
      {/* Hero Section */}
      <section
        id="overview"
        className="relative py-12 sm:py-16 md:py-24 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-36 border-b border-slate-200/70 dark:border-white/10 bg-gradient-to-b from-slate-50 via-white to-white dark:from-navy-950 dark:to-navy-900/60"
      >
        <div className="pointer-events-none absolute -top-24 right-0 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-[#0052cc]/10 blur-[90px]" />

        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="max-w-5xl mx-auto flex flex-col gap-5 sm:gap-6 relative z-10"
        >
          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-2 text-[11px] sm:text-xs font-bold text-[#0052cc] dark:text-blue-400 uppercase tracking-widest"
          >
            <Link href="/" className="hover:underline">
              Home
            </Link>
            <span>/</span>
            <span>Enterprise AI Development Services</span>
          </motion.div>

          <motion.span
            variants={itemVariants}
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#0052cc]/10 text-[#0052cc] dark:text-blue-400 text-[11px] sm:text-xs font-extrabold uppercase tracking-wider w-fit"
          >
            <Sparkles className="h-3.5 w-3.5" /> Guwahati, Assam &amp; Northeast India
          </motion.span>

          <motion.h1
            variants={itemVariants}
            className="font-display font-extrabold text-[1.95rem] sm:text-4xl md:text-5xl lg:text-6xl leading-[1.1] tracking-tight text-slate-900 dark:text-white"
          >
            Enterprise AI Development Services in{' '}
            <span className="bg-gradient-to-r from-[#0052cc] via-blue-600 to-purple-600 bg-clip-text text-transparent dark:from-blue-400 dark:to-purple-400">
              Guwahati &amp; Northeast India
            </span>
          </motion.h1>

          <motion.p
            variants={itemVariants}
            className="text-sm sm:text-base md:text-lg text-slate-600 dark:text-slate-300 max-w-3xl leading-relaxed"
          >
            Algoguido Technologies delivers <strong>enterprise AI development services</strong>,{' '}
            <strong>custom AI SaaS solutions in Guwahati</strong>, and{' '}
            <strong>data analytics consulting across Northeast India</strong>—helping decision-makers cut manual operations by up to 60%, accelerate sales pipelines, and boost revenue growth by 30%.
          </motion.p>

          {/* USP Differentiation Bullet List */}
          <motion.ul
            variants={itemVariants}
            className="flex flex-col gap-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-200 max-w-2xl bg-white/80 dark:bg-navy-900/50 border border-slate-200/70 dark:border-white/10 rounded-2xl p-4 sm:p-5 shadow-sm"
          >
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900 dark:text-white">In-House AI Research Labs:</strong> Custom LLMs, RAG pipelines &amp; multi-agent systems engineered in Guwahati.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900 dark:text-white">Rapid SaaS Rollout (4–6 Weeks):</strong> Launch production web apps &amp; CRM/ERP integrations without multi-quarter delays.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>
                <strong className="text-slate-900 dark:text-white">Proven Business ROI:</strong> Powering live platforms (<strong>eduAI365</strong>, <strong>LeadGrowAI</strong>, <strong>LeadFinder</strong>, <strong>NidanPolyclinic</strong>, <strong>AlgoDatacenter</strong>).
              </span>
            </li>
          </motion.ul>

          {/* Mobile-First Full-Width CTA Row */}
          <motion.div
            variants={itemVariants}
            className="flex flex-col sm:flex-row flex-wrap items-stretch sm:items-center gap-3 pt-1"
          >
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
              <Link
                href="/#contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-[#0052cc] hover:bg-blue-700 text-white font-bold text-xs uppercase tracking-wider px-7 py-4 shadow-md transition-colors"
              >
                Get Our Free AI Consultation <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.div>

            <motion.a
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              href="https://wa.me/918638526521?text=Hi%2C%20I%27d%20like%20to%20discuss%20Enterprise%20AI%20Development%20Services."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider px-6 py-4 shadow-md transition-colors"
            >
              <MessageSquare className="h-4 w-4" /> Chat on WhatsApp
            </motion.a>

            <span className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2.5 rounded-xl bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 border border-emerald-500/25 text-[11px] font-bold">
              <ShieldCheck className="h-4 w-4 shrink-0" /> 100% NDA Protected • Same-Day Reply
            </span>
          </motion.div>

          <motion.div
            variants={itemVariants}
            className="flex flex-wrap items-center gap-2 text-[11px] font-semibold text-slate-600 dark:text-slate-300"
          >
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#0052cc]/10 text-[#0052cc] dark:text-blue-400 border border-[#0052cc]/20">
              <Award className="h-3.5 w-3.5" /> UDYAM Registered MSME
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
              <ShieldCheck className="h-3.5 w-3.5 text-[#0052cc]" /> ISO-Aligned Security
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10">
              Direct Call:{' '}
              <a href="tel:+916003526521" className="font-bold text-[#0052cc] dark:text-blue-400 hover:underline">
                +91-6003526521
              </a>
            </span>
          </motion.div>

          {/* Above-the-fold Client & Platform Logo Strip with Brief Results */}
          <motion.div
            variants={itemVariants}
            className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-2.5 pt-2"
          >
            {[
              { name: 'eduAI365', logo: '/logos/eduai365.jpg', result: '70% faster campus ops' },
              { name: 'LeadGrowAI', logo: '/logos/leadgrowai.png', result: '30%+ lead conversion' },
              { name: 'LeadFinder', logo: '/logos/leadfinder.png', result: '10x market discovery' },
              { name: 'NidanPolyclinic', logo: '/logos/nidanpolyclinic.png', result: '60% less clinic admin' },
              { name: 'AlgoDatacenter', logo: '/logos/algodatacenter.png', result: '99.9% uptime & speed' },
            ].map((client) => (
              <div
                key={client.name}
                className="flex items-center gap-2.5 rounded-xl bg-white/90 dark:bg-navy-900/70 border border-slate-200/80 dark:border-white/10 px-3 py-2 shadow-sm"
              >
                <img
                  src={client.logo}
                  alt={`${client.name} logo`}
                  className="h-8 w-8 rounded-lg object-contain bg-white p-0.5 border border-slate-200/70 shrink-0"
                />
                <div className="min-w-0">
                  <p className="text-[11px] font-extrabold text-slate-900 dark:text-white truncate">
                    {client.name}
                  </p>
                  <p className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-400 truncate">
                    {client.result}
                  </p>
                </div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Proven Business ROI Showcase (Snap Carousel on Mobile, Grid on Desktop) */}
      <section
        id="roi"
        className="py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-36 border-b border-slate-200/70 dark:border-white/10 bg-slate-50/70 dark:bg-navy-900/20"
      >
        <div className="max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.4 }}
            className="mb-7 sm:mb-10"
          >
            <span className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-[#0052cc] dark:text-blue-400">
              Production Case Studies &amp; Live Platforms
            </span>
            <h2 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-900 dark:text-white mt-1.5">
              Proven Business ROI Across 5 Live Enterprise Platforms
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-2xl">
              Every system we architect is backed by real-world production deployments serving education, B2B sales, healthcare, and cloud infrastructure across Assam and Northeast India.
            </p>
            <p className="sm:hidden text-[11px] font-bold text-[#0052cc] dark:text-blue-400 mt-2">
              Swipe cards horizontally →
            </p>
          </motion.div>

          <div className="flex overflow-x-auto snap-x snap-mandatory gap-4 pb-3 -mx-4 px-4 sm:mx-0 sm:px-0 sm:pb-0 sm:grid sm:grid-cols-2 lg:grid-cols-3 sm:overflow-visible">
            {ROI_PLATFORMS.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.name}
                  custom={idx}
                  variants={cardRevealVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.15 }}
                  whileHover={{ y: -4 }}
                  className="min-w-[82vw] sm:min-w-0 snap-center rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-navy-950/80 p-5 sm:p-6 shadow-sm hover:shadow-md transition-shadow flex flex-col justify-between gap-4"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      {item.logo ? (
                        <img
                          src={item.logo}
                          alt={`${item.name} logo`}
                          className="h-11 w-11 rounded-xl object-contain bg-white p-1 border border-slate-200/80 shrink-0"
                        />
                      ) : (
                        <span className="h-11 w-11 rounded-xl bg-[#0052cc]/10 text-[#0052cc] dark:text-blue-400 flex items-center justify-center shrink-0">
                          <Icon className="h-5 w-5" />
                        </span>
                      )}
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
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Core Sections */}
      <section className="py-12 sm:py-16 md:py-20 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-36">
        <div className="max-w-5xl mx-auto grid gap-6 sm:gap-10">
          <motion.div
            id="why-guwahati"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-5 sm:p-8 bg-slate-50/60 dark:bg-navy-900/40"
          >
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white mb-3 flex items-center gap-2.5">
              <Brain className="h-5 w-5 sm:h-6 sm:w-6 text-[#0052cc] shrink-0" /> Why Choose Enterprise AI Development in Guwahati?
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Partnering with a local engineering hub in Guwahati gives organizations across Assam, Shillong, Dibrugarh, Jorhat, Tura, Dhubri, and Goalpara direct access to senior AI engineers, on-site discovery workshops, and dedicated post-launch support without offshore time-zone delays.
            </p>
          </motion.div>

          <motion.div
            id="process"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-5 sm:p-8 bg-slate-50/60 dark:bg-navy-900/40"
          >
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white mb-4 flex items-center gap-2.5">
              <Layers className="h-5 w-5 sm:h-6 sm:w-6 text-[#0052cc] shrink-0" /> Our End-to-End AI &amp; SaaS Development Process
            </h2>
            <div className="grid sm:grid-cols-3 gap-3.5 sm:gap-4 text-sm">
              {[
                {
                  step: '01',
                  title: 'Discovery (2–4 Weeks)',
                  desc: 'Data readiness audit, LLM/RAG architecture blueprint, and ROI scoping.',
                },
                {
                  step: '02',
                  title: 'Prototyping (4–6 Weeks)',
                  desc: 'Custom AI SaaS MVP, agentic workflows, and enterprise CRM ERP integration.',
                },
                {
                  step: '03',
                  title: 'Deployment (6–8 Weeks)',
                  desc: 'Hardened cloud rollout on AlgoDatacenter/AWS, ISO-aligned security controls, and team training.',
                },
              ].map((phase) => (
                <motion.div
                  key={phase.step}
                  whileHover={{ y: -3 }}
                  className="p-4 rounded-xl bg-white dark:bg-navy-950 border border-slate-200/70 dark:border-white/10 shadow-sm"
                >
                  <span className="text-[10px] font-extrabold uppercase tracking-widest text-slate-400">
                    Phase {phase.step}
                  </span>
                  <p className="font-extrabold text-[#0052cc] dark:text-blue-400 mt-0.5">
                    {phase.title}
                  </p>
                  <p className="text-xs text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                    {phase.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <div id="solutions" className="grid md:grid-cols-2 gap-5 sm:gap-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4 }}
              className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-5 sm:p-8 bg-white dark:bg-navy-900/40"
            >
              <h2 className="font-display font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <Cpu className="h-5 w-5 text-[#0052cc] shrink-0" /> Industry-Specific AI Solutions for the Northeast
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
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
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.4, delay: 0.08 }}
              className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-5 sm:p-8 bg-white dark:bg-navy-900/40"
            >
              <h2 className="font-display font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white mb-3 flex items-center gap-2">
                <Database className="h-5 w-5 text-[#0052cc] shrink-0" /> Key Benefits of AI Modernization for Enterprises
              </h2>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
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
            </motion.div>
          </div>

          {/* Interactive Framer Motion Accordion FAQ Section */}
          <motion.div
            id="faq"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-5 sm:p-8 bg-white dark:bg-navy-900/40"
          >
            <h2 className="font-display font-extrabold text-xl sm:text-2xl text-slate-900 dark:text-white mb-5 sm:mb-6 flex items-center gap-2.5">
              <HelpCircle className="h-5 w-5 sm:h-6 sm:w-6 text-[#0052cc] shrink-0" /> Frequently Asked Questions About Enterprise AI Development
            </h2>
            <div className="grid gap-3">
              {faqs.map((faq, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={faq.q}
                    className="rounded-xl border border-slate-200/70 dark:border-white/10 bg-slate-50/70 dark:bg-navy-950/60 overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="w-full px-4 sm:px-5 py-4 flex items-center justify-between text-left gap-3"
                    >
                      <h3 className="font-bold text-xs sm:text-base text-slate-900 dark:text-white leading-snug">
                        {faq.q}
                      </h3>
                      <motion.span
                        animate={{ rotate: isOpen ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="shrink-0 text-slate-400"
                      >
                        <ChevronDown className="h-4 w-4" />
                      </motion.span>
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: 'easeInOut' }}
                          className="overflow-hidden border-t border-slate-200/60 dark:border-white/10"
                        >
                          <p className="px-4 sm:px-5 py-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Internal Links to Research, Blog & Training */}
          <motion.div
            id="insights"
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4 }}
            className="rounded-2xl border border-slate-200/80 dark:border-white/10 p-5 sm:p-8 bg-slate-50/60 dark:bg-navy-900/40"
          >
            <h2 className="font-display font-extrabold text-lg sm:text-xl text-slate-900 dark:text-white mb-3">
              AI Research &amp; Innovation Labs Insights
            </h2>
            <div className="flex flex-col sm:flex-row sm:flex-wrap gap-2.5 sm:gap-3 text-xs font-bold">
              <Link
                href="/blog/future-of-ai-in-enterprise"
                className="px-4 py-2.5 rounded-lg bg-white dark:bg-navy-950 border border-slate-200 dark:border-white/10 text-[#0052cc] dark:text-blue-400 hover:underline"
              >
                The Future of AI in Enterprise Solutions →
              </Link>
              <Link
                href="/blog/data-analytics-basic-need"
                className="px-4 py-2.5 rounded-lg bg-white dark:bg-navy-950 border border-slate-200 dark:border-white/10 text-[#0052cc] dark:text-blue-400 hover:underline"
              >
                Why Data Analytics Is a Basic Need →
              </Link>
              <Link
                href="/blog/low-cost-lead-generation"
                className="px-4 py-2.5 rounded-lg bg-white dark:bg-navy-950 border border-slate-200 dark:border-white/10 text-[#0052cc] dark:text-blue-400 hover:underline"
              >
                Low-Cost AI Lead Generation →
              </Link>
              <Link
                href="/industrial-training"
                className="px-4 py-2.5 rounded-lg bg-white dark:bg-navy-950 border border-slate-200 dark:border-white/10 text-[#0052cc] dark:text-blue-400 hover:underline"
              >
                Industrial AI &amp; SaaS Training →
              </Link>
            </div>
          </motion.div>

          {/* Bottom Conversion CTA Banner */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="rounded-2xl bg-gradient-to-r from-[#0052cc] to-indigo-700 text-white p-6 sm:p-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-xl mb-4"
          >
            <div className="max-w-xl">
              <p className="text-[11px] sm:text-xs font-extrabold uppercase tracking-widest text-blue-200">
                Start Your Digital Transformation in Guwahati &amp; Northeast India
              </p>
              <h2 className="font-display font-extrabold text-xl sm:text-3xl mt-1">
                Ready to Build Your Custom Enterprise AI Platform?
              </h2>
              <p className="text-xs sm:text-sm text-blue-100 mt-2 leading-relaxed">
                Get a tailored architecture roadmap, timeline, and ROI estimate from our Guwahati engineering team—100% NDA protected with same-day response.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row flex-wrap gap-3 w-full md:w-auto shrink-0">
              <motion.div whileTap={{ scale: 0.97 }} className="w-full sm:w-auto">
                <Link
                  href="/#contact"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-white text-[#0052cc] font-bold text-xs uppercase tracking-wider px-6 py-3.5 shadow-md hover:bg-blue-50 transition-colors"
                >
                  Get Our Free AI Consultation <ArrowRight className="h-4 w-4" />
                </Link>
              </motion.div>
              <motion.a
                whileTap={{ scale: 0.97 }}
                href="https://wa.me/918638526521?text=Hi%2C%20I%27d%20like%20to%20book%20a%20Free%20AI%20Consultation."
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider px-6 py-3.5 shadow-md transition-colors"
              >
                <MessageSquare className="h-4 w-4" /> WhatsApp Us
              </motion.a>
            </div>
          </motion.div>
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
