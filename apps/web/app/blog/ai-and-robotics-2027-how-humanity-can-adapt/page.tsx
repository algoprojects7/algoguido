'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion as originalMotion } from 'framer-motion';
import {
  ArrowLeft,
  Share2,
  Bookmark,
  ThumbsUp,
  Calendar,
  Clock,
  ExternalLink,
  Cpu,
  Bot,
  Globe,
  GraduationCap,
  HeartHandshake,
  CheckCircle2,
  AlertTriangle,
  Compass,
  Users,
  Landmark,
  HelpCircle,
  Sparkles,
  Languages,
} from 'lucide-react';
import { Card, Button } from '@algoguido/ui';
import { BLOG_TRANSLATIONS, type BlogLang } from './translations';

const motion = originalMotion as any;

export default function AIRobotics2027BlogPage() {
  const [lang, setLang] = useState<BlogLang>('en');
  const [liked, setLiked] = useState(false);
  const [likeCount, setLikeCount] = useState(418);
  const [bookmarked, setBookmarked] = useState(false);
  const footerRef = React.useRef<HTMLDivElement>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const qLang = params.get('lang');
    if (qLang === 'as' || qLang === 'bn' || qLang === 'en') {
      setLang(qLang);
    }
  }, []);

  const t = BLOG_TRANSLATIONS[lang];

  const handleLanguageChange = (nextLang: BlogLang) => {
    setLang(nextLang);
    const url = new URL(window.location.href);
    if (nextLang === 'en') {
      url.searchParams.delete('lang');
    } else {
      url.searchParams.set('lang', nextLang);
    }
    window.history.replaceState({}, '', url.toString());
  };

  const handleLike = () => {
    if (liked) {
      setLiked(false);
      setLikeCount((prev) => prev - 1);
    } else {
      setLiked(true);
      setLikeCount((prev) => prev + 1);
    }
  };

  const handleShare = () => {
    const url = new URL(window.location.href);
    if (lang === 'en') {
      url.searchParams.delete('lang');
    } else {
      url.searchParams.set('lang', lang);
    }
    const shareUrl = url.toString();
    const shareTitle = `${t.titlePart1} ${t.titlePart2}`;
    if (navigator.share) {
      navigator.share({
        title: shareTitle,
        text: t.lead2,
        url: shareUrl,
      });
    } else {
      navigator.clipboard.writeText(shareUrl).then(() => {
        alert(t.copiedMsg);
      });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.12,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', stiffness: 100, damping: 15 },
    },
  };

  const stepMeta = [
    {
      bg: 'bg-[#0052cc]',
      icon: Compass,
      iconColor: 'text-[#0052cc] dark:text-blue-400',
    },
    {
      bg: 'bg-purple-600',
      icon: Users,
      iconColor: 'text-purple-600 dark:text-purple-400',
    },
    {
      bg: 'bg-emerald-600',
      icon: Landmark,
      iconColor: 'text-emerald-600 dark:text-emerald-400',
    },
  ];

  return (
    <div
      lang={lang}
      style={
        lang === 'en'
          ? undefined
          : { fontFamily: 'var(--font-bengali), system-ui, sans-serif' }
      }
      className="min-h-screen bg-[#FAF9F5] dark:bg-[#070b19] transition-colors duration-300 font-sans text-slate-800 dark:text-slate-200 relative overflow-x-hidden"
    >
      {/* Decorative Blur Background Highlights */}
      <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-500/[0.03] dark:bg-blue-500/[0.02] rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute top-[30%] right-1/4 w-[400px] h-[400px] bg-amber-500/[0.03] dark:bg-amber-500/[0.015] rounded-full blur-[120px] pointer-events-none" />

      {/* Header Strip */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-white/5 transition-all">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-3">
          <Link href="/#blog" className="flex items-center gap-2 group shrink-0">
            <ArrowLeft className="h-4 w-4 text-slate-500 group-hover:-translate-x-1 transition-transform" />
            <span className="text-xs sm:text-sm font-extrabold tracking-tight bg-gradient-to-r from-slate-900 to-slate-700 dark:from-white dark:to-slate-300 bg-clip-text text-transparent">
              {t.backToBlog}
            </span>
          </Link>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Language Switcher */}
            <div
              className="flex items-center gap-1 p-1 rounded-full bg-slate-100 dark:bg-slate-900 border border-slate-200/70 dark:border-white/10"
              role="group"
              aria-label="Select Article Language"
            >
              <Languages className="h-3.5 w-3.5 text-slate-400 ml-1.5 mr-0.5 hidden sm:block" />
              {(
                [
                  { code: 'en', label: 'EN', full: 'English' },
                  { code: 'as', label: 'অসমীয়া', full: 'Assamese' },
                  { code: 'bn', label: 'বাংলা', full: 'Bangla' },
                ] as const
              ).map((item) => (
                <button
                  key={item.code}
                  type="button"
                  onClick={() => handleLanguageChange(item.code)}
                  title={item.full}
                  className={`px-2.5 py-1 rounded-full text-xs font-bold transition-all ${
                    lang === item.code
                      ? 'bg-[#0052cc] text-white shadow-sm'
                      : 'text-slate-600 dark:text-slate-300 hover:bg-white/70 dark:hover:bg-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              onClick={handleShare}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title={t.shareLabel}
              aria-label={t.shareLabel}
            >
              <Share2 className="h-4 w-4 text-slate-500 dark:text-slate-400" />
            </button>
            <button
              onClick={() => setBookmarked(!bookmarked)}
              className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              title="Bookmark Article"
              aria-label="Bookmark Article"
            >
              <Bookmark
                className={`h-4 w-4 transition-colors ${
                  bookmarked
                    ? 'fill-blue-500 text-blue-500'
                    : 'text-slate-500 dark:text-slate-400'
                }`}
              />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
        <motion.article
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          className="flex flex-col gap-10"
        >
          {/* Author & Article Header */}
          <motion.div variants={itemVariants}>
            <div className="flex flex-wrap items-center justify-between gap-4 border-b border-slate-200/60 dark:border-white/5 pb-4 mb-4">
              <div className="flex items-center gap-3">
                <div className="relative h-10 w-10 rounded-full overflow-hidden border border-slate-200/50 dark:border-white/5 bg-white shrink-0 shadow-sm flex items-center justify-center">
                  <Image
                    src="/logo.png"
                    alt="Algoguido Technologies Logo"
                    width={32}
                    height={32}
                    className="object-contain"
                  />
                </div>
                <div>
                  <h4 className="font-extrabold text-slate-950 dark:text-white text-sm">
                    Dr. Mostaque Hassan, PhD, GAU
                  </h4>
                  <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                    Founder cum Director, Algoguido Technologies Pvt. Ltd., Guwahati
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-slate-400 font-medium">
                <Calendar className="h-3 w-3" />
                <time dateTime="2026-12-29">{t.date}</time>
                <span className="mx-1">•</span>
                <Clock className="h-3 w-3" />
                <span>{t.readTime}</span>
              </div>
            </div>

            {/* Inline Language Banner for Readers */}
            <div className="flex flex-wrap items-center justify-between gap-3 bg-white/80 dark:bg-slate-900/50 border border-slate-200/60 dark:border-white/10 rounded-2xl px-4 py-2.5 mb-6">
              <span className="text-xs font-semibold text-slate-600 dark:text-slate-300 flex items-center gap-2">
                <Languages className="h-4 w-4 text-[#0052cc] dark:text-blue-400" />
                Read this urgent report in your language:
              </span>
              <div className="flex items-center gap-2">
                {(
                  [
                    { code: 'en', label: 'English' },
                    { code: 'as', label: 'অসমীয়া (Assamese)' },
                    { code: 'bn', label: 'বাংলা (Bangla)' },
                  ] as const
                ).map((item) => (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => handleLanguageChange(item.code)}
                    className={`px-3 py-1 rounded-full text-xs font-bold transition-all ${
                      lang === item.code
                        ? 'bg-[#0052cc] text-white shadow-sm'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-col gap-4 mt-4">
              <div className="flex items-center gap-2">
                <span className="text-xs font-extrabold tracking-widest text-[#0052cc] dark:text-blue-400 uppercase">
                  {t.category}
                </span>
              </div>
              <h1 className="font-display font-extrabold text-3xl md:text-5xl text-slate-950 dark:text-white leading-tight tracking-tight">
                {t.titlePart1}{' '}
                <span className="bg-gradient-to-r from-[#0052cc] via-blue-600 to-amber-500 bg-clip-text text-transparent">
                  {t.titlePart2}
                </span>
              </h1>
              <p className="text-base md:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-medium text-justify">
                {t.lead1}
              </p>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed italic border-l-4 border-[#0052cc]/60 pl-4 text-justify">
                {t.lead2}
              </p>
            </div>
          </motion.div>

          {/* Hero Visual */}
          <motion.div
            variants={itemVariants}
            className="w-full relative rounded-3xl overflow-hidden shadow-xl aspect-[40/21] bg-[#080f24] border border-slate-200/50 dark:border-white/5 group"
          >
            <Image
              src="/blog/ai_robotics_2027_hero.png"
              alt="AI and Robotics Impact on Jobs: 2027 Survival Blueprint"
              fill
              quality={100}
              className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
              sizes="(max-width: 768px) 100vw, 896px"
              priority
            />
          </motion.div>

          {/* Key Takeaways */}
          <motion.div variants={itemVariants}>
            <Card className="p-6 md:p-8 rounded-3xl border border-blue-200/60 dark:border-blue-900/30 bg-blue-50/50 dark:bg-blue-950/15 backdrop-blur-md">
              <div className="flex items-center gap-2.5 mb-4">
                <Sparkles className="h-5 w-5 text-[#0052cc] dark:text-blue-400" />
                <h2 className="font-display font-extrabold text-lg md:text-xl text-slate-950 dark:text-white">
                  {t.keyTakeawaysTitle}
                </h2>
              </div>
              <ul className="flex flex-col gap-3">
                {t.keyTakeaways.map((point, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <CheckCircle2 className="h-5 w-5 text-[#0052cc] dark:text-blue-400 shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed font-medium text-justify">
                      {point}
                    </span>
                  </li>
                ))}
              </ul>
            </Card>
          </motion.div>

          {/* Section 1: Why 2027 Is a Turning Point */}
          <motion.section variants={itemVariants} className="flex flex-col gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-amber-50 dark:bg-amber-950/30 text-amber-600 dark:text-amber-400 border border-amber-200/50 dark:border-amber-900/30">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <h2 className="font-display font-extrabold text-2xl md:text-3xl text-slate-950 dark:text-white tracking-tight">
                {t.turningPointTitle}
              </h2>
            </div>
            {t.turningPointParagraphs.map((para, idx) => (
              <p
                key={idx}
                className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed text-justify"
              >
                {para}
              </p>
            ))}
          </motion.section>

          {/* Section 2: Human vs. AI and Robotics */}
          <motion.section variants={itemVariants}>
            <Card className="overflow-hidden border border-slate-200/50 dark:border-white/5 bg-white/70 dark:bg-slate-900/40 backdrop-blur-md rounded-3xl hover:shadow-2xl transition-all duration-500">
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 p-6 md:p-8 items-center">
                <div className="md:col-span-6 flex flex-col gap-5">
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-xl bg-blue-500 text-white shadow-sm shadow-blue-500/20">
                      <Cpu className="h-5 w-5" />
                    </div>
                    <h2 className="font-display font-extrabold text-xl md:text-2xl text-slate-950 dark:text-white leading-tight">
                      {t.humanVsAiTitle}
                    </h2>
                  </div>
                  <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed text-justify">
                    {t.humanVsAiIntro}
                  </p>
                  <ul className="flex flex-col gap-3">
                    <li className="flex items-start gap-3">
                      <Cpu className="h-5 w-5 text-blue-500 shrink-0 mt-0.5" />
                      <span className="text-xs md:text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed text-justify">
                        <strong>{t.cognitiveLabel}</strong> {t.cognitiveText}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <Bot className="h-5 w-5 text-purple-500 shrink-0 mt-0.5" />
                      <span className="text-xs md:text-sm text-slate-700 dark:text-slate-300 font-medium leading-relaxed text-justify">
                        <strong>{t.physicalLabel}</strong> {t.physicalText}
                      </span>
                    </li>
                  </ul>
                  <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 leading-relaxed text-justify">
                    {t.humanVsAiOutro}
                  </p>
                </div>
                <div className="md:col-span-6 relative w-full aspect-[4/3] bg-[#0a122a] rounded-2xl overflow-hidden shadow-lg hover:scale-[1.02] transition-transform duration-500">
                  <Image
                    src="/blog/human_vs_ai_robotics.png"
                    alt="Human orchestrating AI models and autonomous robotics rather than competing head-on"
                    fill
                    quality={100}
                    className="object-contain"
                    sizes="(max-width: 768px) 100vw, 440px"
                  />
                </div>
              </div>
            </Card>
          </motion.section>

          {/* Section 3 & 4: Developing Countries & Higher Education */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 md:p-7 rounded-3xl border border-slate-200/50 dark:border-white/5 bg-white/70 dark:bg-slate-900/40 backdrop-blur-md flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 text-rose-600 dark:text-rose-400 border border-rose-200/50 dark:border-rose-900/30">
                  <Globe className="h-5 w-5" />
                </div>
                <h2 className="font-display font-extrabold text-xl text-slate-950 dark:text-white leading-tight">
                  {t.developingTitle}
                </h2>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed text-justify">
                {t.developingP1}
              </p>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed text-justify">
                {t.developingP2}
              </p>
              <div className="mt-auto bg-rose-50/60 dark:bg-rose-950/15 border border-rose-100 dark:border-rose-900/20 rounded-2xl p-4">
                <p className="text-xs font-semibold text-rose-700 dark:text-rose-400 leading-relaxed text-justify">
                  {t.developingCallout}
                </p>
              </div>
            </Card>

            <Card className="p-6 md:p-7 rounded-3xl border border-slate-200/50 dark:border-white/5 bg-white/70 dark:bg-slate-900/40 backdrop-blur-md flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 text-indigo-600 dark:text-indigo-400 border border-indigo-200/50 dark:border-indigo-900/30">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <h2 className="font-display font-extrabold text-xl text-slate-950 dark:text-white leading-tight">
                  {t.educationTitle}
                </h2>
              </div>
              <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed text-justify">
                {t.educationIntro}
              </p>
              <ul className="flex flex-col gap-2.5 text-sm text-slate-700 dark:text-slate-300">
                {t.educationBullets.map((b, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-indigo-500 shrink-0 mt-1" />
                    <span className="text-justify">
                      <strong>{b.label}</strong> {b.text}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed mt-auto pt-2 border-t border-slate-200/50 dark:border-white/5 text-justify">
                {t.educationOutro}
              </p>
            </Card>
          </motion.div>

          {/* Section 5: Protecting Human Dignity */}
          <motion.section variants={itemVariants}>
            <Card className="p-6 md:p-8 rounded-3xl border border-slate-200/50 dark:border-white/5 bg-gradient-to-br from-amber-50/50 via-white/70 to-blue-50/40 dark:from-amber-950/10 dark:via-slate-900/40 dark:to-blue-950/15 backdrop-blur-md flex flex-col gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-amber-500/10 text-amber-600 dark:text-amber-400 border border-amber-200/50 dark:border-amber-900/30">
                  <HeartHandshake className="h-5 w-5" />
                </div>
                <h2 className="font-display font-extrabold text-xl md:text-2xl text-slate-950 dark:text-white leading-tight">
                  {t.dignityTitle}
                </h2>
              </div>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed text-justify">
                {t.dignityP1}
              </p>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed text-justify">
                {t.dignityP2}
              </p>
              <p className="text-sm font-bold text-slate-900 dark:text-white text-justify">
                {t.dignityP3}
              </p>
            </Card>
          </motion.section>

          {/* Section 6: The Immediate Blueprint (3-Step Action Plan) */}
          <motion.section variants={itemVariants} className="flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="text-xs font-extrabold tracking-widest text-[#0052cc] dark:text-blue-400 uppercase">
                {t.blueprintBadge}
              </span>
              <h2 className="font-display font-extrabold text-2xl md:text-3.5xl text-slate-950 dark:text-white tracking-tight">
                {t.blueprintTitle}
              </h2>
              <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed text-justify">
                {t.blueprintIntro}
              </p>
            </div>

            {/* Blueprint Banner Visual */}
            <div className="w-full relative rounded-3xl overflow-hidden shadow-xl aspect-[16/9] bg-[#09142c] border border-slate-200/50 dark:border-white/5 group">
              <Image
                src="/blog/humanity_adaptation_blueprint.png"
                alt="Humanity's 3-Step Adaptation Blueprint: Individuals, Educators, and Governments collaborating with AI"
                fill
                quality={100}
                className="object-contain transition-transform duration-700 group-hover:scale-[1.02]"
                sizes="(max-width: 768px) 100vw, 896px"
              />
            </div>

            <div className="flex flex-col gap-5">
              {t.steps.map((step, sIdx) => {
                const meta = stepMeta[sIdx];
                const StepIcon = meta.icon;
                return (
                  <Card
                    key={sIdx}
                    className="p-6 md:p-7 rounded-3xl border border-slate-200/50 dark:border-white/5 bg-white/70 dark:bg-slate-900/40 backdrop-blur-md"
                  >
                    <div className="flex items-center gap-3 mb-4">
                      <span
                        className={`flex items-center justify-center h-8 w-8 rounded-lg ${meta.bg} text-white font-bold text-sm shadow-sm shrink-0`}
                      >
                        {step.num}
                      </span>
                      <div className="flex items-center gap-2">
                        <StepIcon className={`h-5 w-5 ${meta.iconColor} shrink-0`} />
                        <h3 className="font-display font-extrabold text-lg md:text-xl text-slate-950 dark:text-white">
                          {step.title}
                        </h3>
                      </div>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed text-justify">
                      {step.intro}
                    </p>
                    <ul className="flex flex-col gap-3">
                      {step.items.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-3">
                          <CheckCircle2 className={`h-5 w-5 ${meta.iconColor} shrink-0 mt-0.5`} />
                          <span className="text-xs md:text-sm text-slate-700 dark:text-slate-300 leading-relaxed text-justify">
                            <strong>{item.title}:</strong> {item.desc}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </Card>
                );
              })}
            </div>
          </motion.section>

          {/* FAQ Section */}
          <motion.section variants={itemVariants} className="flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                <HelpCircle className="h-5 w-5" />
              </div>
              <h2 className="font-display font-extrabold text-2xl md:text-3xl text-slate-950 dark:text-white tracking-tight">
                {t.faqTitle}
              </h2>
            </div>

            <div className="flex flex-col gap-4">
              {t.faqs.map((faq, idx) => (
                <Card
                  key={idx}
                  className="p-5 md:p-6 rounded-2xl border border-slate-200/50 dark:border-white/5 bg-white/70 dark:bg-slate-900/40 backdrop-blur-md"
                >
                  <h3 className="font-display font-bold text-base md:text-lg text-slate-950 dark:text-white mb-2">
                    {faq.q}
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed text-justify">
                    {faq.a}
                  </p>
                </Card>
              ))}
            </div>
          </motion.section>

          {/* The Choice Before Us Banner */}
          <motion.section variants={itemVariants}>
            <Card className="p-7 md:p-10 rounded-3xl border border-slate-200/50 dark:border-white/5 bg-gradient-to-br from-slate-900 via-[#0b1b3a] to-slate-900 text-white shadow-xl flex flex-col gap-5">
              <h2 className="font-display font-extrabold text-2xl md:text-3xl leading-tight">
                {t.choiceTitle}
              </h2>
              <p className="text-sm md:text-base text-slate-300 leading-relaxed text-justify">
                {t.choiceIntro}
              </p>
              <ol className="flex flex-col gap-2.5 text-sm text-slate-200 list-decimal list-inside font-medium">
                {t.choiceList.map((item, idx) => (
                  <li key={idx}>
                    <strong>{item.bold}</strong>
                    {item.rest}
                  </li>
                ))}
              </ol>
              <p className="text-xs md:text-sm font-bold text-amber-400 tracking-wide pt-2">
                {t.choiceClosing}
              </p>
            </Card>
          </motion.section>

          {/* Social Feedback / Like & Share */}
          <motion.div
            variants={itemVariants}
            className="flex justify-between items-center bg-white dark:bg-slate-900/30 border border-slate-200/50 dark:border-white/5 rounded-2xl px-6 py-4"
          >
            <div className="flex items-center gap-6">
              <button
                onClick={handleLike}
                className="flex items-center gap-2 group text-sm font-semibold transition-colors"
              >
                <ThumbsUp
                  className={`h-5 w-5 transition-transform group-hover:scale-110 ${
                    liked ? 'text-[#0052cc] fill-[#0052cc]' : 'text-slate-500'
                  }`}
                />
                <span className={liked ? 'text-[#0052cc]' : 'text-slate-600 dark:text-slate-400'}>
                  {likeCount} {t.likesLabel}
                </span>
              </button>
            </div>

            <Button variant="outline" className="text-xs font-bold gap-2" onClick={handleShare}>
              <Share2 className="h-4 w-4" /> {t.shareLabel}
            </Button>
          </motion.div>

          {/* Hashtags Footer */}
          <motion.div
            ref={footerRef}
            variants={itemVariants}
            id="blog-footer"
            className="flex flex-col gap-6 pt-6 border-t border-slate-200/60 dark:border-white/5"
          >
            <h4 className="font-bold text-slate-900 dark:text-white text-sm uppercase tracking-wider">
              {t.relatedTopics}
            </h4>
            <div className="flex flex-wrap gap-2">
              {[
                'ArtificialIntelligence',
                'Robotics',
                'FutureOfWork',
                'Automation',
                'GlobalEconomy',
                'AIOrchestrator',
                'AlgoguidoTechnologies',
              ].map((tag) => (
                <Link
                  key={tag}
                  href={`/sitemap?q=${tag.toLowerCase()}`}
                  className="px-3 py-1.5 rounded-full text-xs font-bold tracking-wide transition-all bg-slate-100 hover:bg-slate-200 dark:bg-white/[0.04] dark:hover:bg-white/[0.08] text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white border border-slate-200/50 dark:border-white/5"
                >
                  #{tag}
                </Link>
              ))}
            </div>

            {/* Publish Blog CTA */}
            <div className="mt-4 p-5 rounded-2xl border border-slate-200/50 dark:border-white/5 bg-white/30 dark:bg-slate-900/10">
              <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                <span className="font-bold text-slate-700 dark:text-slate-300">
                  {t.publishTitle}
                </span>
                {t.publishBodyPrefix}
                <a
                  href="mailto:info@algoguido.com"
                  className="text-[#0052cc] dark:text-blue-400 font-semibold hover:underline"
                >
                  info@algoguido.com
                </a>
                {t.publishBodySuffix}
              </p>
            </div>

            {/* Back Home CTA Footer */}
            <div className="bg-gradient-to-r from-blue-500/5 to-purple-500/5 dark:from-blue-950/10 dark:to-purple-950/10 border border-slate-200/50 dark:border-white/5 rounded-3xl p-6 md:p-8 flex flex-col md:flex-row items-center justify-between gap-6 mt-2">
              <div className="flex flex-col gap-1 text-center md:text-left">
                <h3 className="font-display font-extrabold text-lg text-slate-900 dark:text-white leading-tight">
                  {t.exploreTitle}
                </h3>
                <p className="text-xs md:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                  {t.exploreBody}
                </p>
              </div>
              <Link href="/">
                <Button className="font-bold gap-2 text-xs uppercase tracking-wider h-11 px-6 rounded-xl bg-gradient-brand hover:scale-[1.02] text-white">
                  {t.exploreCta} <ExternalLink className="h-4 w-4" />
                </Button>
              </Link>
            </div>
          </motion.div>
        </motion.article>
      </main>
    </div>
  );
}
