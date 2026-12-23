'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion as originalMotion } from 'framer-motion';
import {
  ArrowRight,
  Award,
  Briefcase,
  ChevronDown,
  GraduationCap,
  Menu,
  X,
} from 'lucide-react';
import ProgramPathways from '@/components/industrial-training/ProgramPathways';
import TrackCards from '@/components/industrial-training/TrackCards';
import FeeCalculator from '@/components/industrial-training/FeeCalculator';
import AdmissionForm from '@/components/academic-project/AdmissionForm';
import FloatingPageNav from '@/components/academic-project/FloatingPageNav';
import {
  FAQ_DATA,
  PROGRAM_PATHWAYS,
  type PathwayId,
} from '@/components/industrial-training/data';

const motion = originalMotion as any;

export default function IndustrialTrainingPage() {
  const [selectedPathway, setSelectedPathway] = useState<PathwayId>('internship');
  const [selectedTrack, setSelectedTrack] = useState<string>('AI & Machine Learning');
  const [activeFaq, setActiveFaq] = useState<number | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const activePathwayObj =
    PROGRAM_PATHWAYS.find((p) => p.id === selectedPathway) || PROGRAM_PATHWAYS[0];

  const handleApplyPathway = (id: PathwayId) => {
    setSelectedPathway(id);
    scrollToSection('apply');
  };

  const handleSelectTrack = (trackFormValue: string) => {
    setSelectedTrack(trackFormValue);
    scrollToSection('calculator');
  };

  const handleApplyRecommendation = (track: string) => {
    setSelectedTrack(track);
    scrollToSection('apply');
  };

  return (
    <div className="min-h-screen bg-[#FDFBF7] text-[#1E242B] font-sans selection:bg-amber-200 selection:text-[#1E242B]">
      {/* Sticky Top Navbar (Matching /academic-project) */}
      <header className="sticky top-0 z-50 bg-[#FDFBF7]/90 backdrop-blur-md border-b border-[#E8E0D0]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
          <Link href="/" className="flex items-center gap-2.5 shrink-0">
            <img
              src="/logo.png"
              alt="Algoguido Technologies"
              className="w-8 h-8 rounded-lg object-contain"
            />
            <span className="font-display font-bold text-base sm:text-lg tracking-tight text-[#0F2942]">
              Algoguido <span className="text-[#C25E1A]">Technologies</span>
            </span>
          </Link>

          <nav className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]">
            <button
              type="button"
              onClick={() => scrollToSection('about')}
              className="hover:text-[#1E242B] transition-colors"
            >
              About
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('programs')}
              className="hover:text-[#1E242B] transition-colors"
            >
              Programs
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('tracks')}
              className="hover:text-[#1E242B] transition-colors"
            >
              Tracks
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('calculator')}
              className="hover:text-[#1E242B] transition-colors"
            >
              Calculator
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('faq')}
              className="hover:text-[#1E242B] transition-colors"
            >
              FAQ
            </button>
          </nav>

          <div className="hidden md:flex items-center gap-4">
            <Link
              href="/academic-project"
              className="text-sm font-semibold text-[#57534E] hover:text-[#1E242B] transition-colors"
            >
              Academic Project
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection('apply')}
              className="px-5 py-2 rounded-full bg-gradient-to-r from-[#D97706] to-[#C25E1A] text-white text-xs font-bold shadow-md shadow-amber-900/10 hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              Apply Now
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-xl border border-[#E8E0D0] bg-white text-[#1E242B]"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Nav Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden border-t border-[#E8E0D0] bg-[#FDFBF7] px-4 py-4 space-y-2">
            {[
              { label: 'About', id: 'about' },
              { label: 'Programs', id: 'programs' },
              { label: 'Tracks', id: 'tracks' },
              { label: 'Calculator', id: 'calculator' },
              { label: 'FAQ', id: 'faq' },
            ].map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSection(item.id)}
                className="block w-full text-left px-3 py-2 rounded-xl text-sm font-medium text-[#1E242B] hover:bg-[#F7F3EB]"
              >
                {item.label}
              </button>
            ))}
            <Link
              href="/academic-project"
              className="block px-3 py-2 rounded-xl text-sm font-semibold text-[#C25E1A] hover:bg-[#F7F3EB]"
            >
              Academic Project Guidelines
            </Link>
            <button
              type="button"
              onClick={() => scrollToSection('apply')}
              className="w-full mt-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#D97706] to-[#C25E1A] text-white text-xs font-bold"
            >
              Apply Now
            </button>
          </div>
        )}
      </header>

      {/* Hero Section (Snapshot-3 Template) */}
      <section className="relative overflow-hidden pt-12 pb-20 lg:pt-20 lg:pb-28 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-6 space-y-7"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#F7F3EB] border border-[#E8E0D0] text-xs font-bold text-[#0F2942]">
              <GraduationCap className="w-3.5 h-3.5 text-[#C25E1A]" />
              <span>Industrial Training &amp; Internships</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-display font-extrabold text-[#1E242B] leading-[1.1] tracking-tight">
              Build Your Career{' '}
              <span className="bg-gradient-to-r from-[#0F2942] via-[#8B4B2B] to-[#C25E1A] bg-clip-text text-transparent">
                With Real Skills
              </span>
            </h1>

            <p className="text-base sm:text-lg text-[#57534E] leading-relaxed max-w-xl">
              From college to corporate with industry-focused learning, fee-based production internships, off-campus Civil Engineering site training, daily mentorship, and a portfolio that gets you hired.
            </p>

            {/* Premium Student Offer Conversion Badge */}
            <button
              type="button"
              onClick={() => scrollToSection('apply')}
              className="group inline-flex items-center gap-2.5 px-3 py-1.5 pr-4 rounded-full bg-gradient-to-r from-[#FFF7ED] via-[#FEF3C7]/80 to-[#FFF7ED] border border-[#F59E0B]/40 shadow-sm hover:shadow-md hover:border-[#C25E1A]/60 transition-all text-left"
            >
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#C25E1A] text-white text-[11px] font-extrabold uppercase tracking-wider">
                25% OFF
              </span>
              <span className="text-xs sm:text-sm font-bold text-[#1E242B]">
                Student Exclusive — Claim 25% Off Program Fees
              </span>
              <ArrowRight className="w-3.5 h-3.5 text-[#C25E1A] group-hover:translate-x-0.5 transition-transform shrink-0" />
            </button>

            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => scrollToSection('apply')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-gradient-to-r from-[#D97706] to-[#C25E1A] text-white text-sm font-bold shadow-lg shadow-amber-900/15 hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                Apply Internship
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('programs')}
                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-white border border-[#E8E0D0] text-[#1E242B] text-sm font-bold hover:bg-[#F7F3EB] transition-colors"
              >
                Explore Programs
              </button>
            </div>

            {/* Trust Metrics Row */}
            <div className="pt-4 grid grid-cols-3 gap-6 max-w-md border-t border-[#E8E0D0]">
              <div>
                <div className="text-2xl sm:text-3xl font-display font-extrabold text-[#1E242B]">
                  4
                </div>
                <div className="text-xs font-medium text-[#57534E] mt-0.5">
                  Training Pathways
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-display font-extrabold text-[#1E242B]">
                  5
                </div>
                <div className="text-xs font-medium text-[#57534E] mt-0.5">
                  Industry Tracks
                </div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-display font-extrabold text-[#1E242B]">
                  Online &amp; Site
                </div>
                <div className="text-xs font-medium text-[#57534E] mt-0.5">
                  Off-Campus Civil Track
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column Visual Card with Floating Badges */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-6 relative"
          >
            <div className="relative rounded-[2rem] overflow-hidden border border-[#E8E0D0] bg-[#F7F3EB] shadow-[0_24px_64px_rgba(30,36,43,0.08)] aspect-[4/3]">
              <img
                src="/academic-hero.jpg"
                alt="Engineers collaborating during Algoguido Industrial Training"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Top-Right Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="absolute -top-5 -right-2 sm:-right-4 bg-white rounded-2xl px-4 py-3 shadow-[0_14px_34px_rgba(30,36,43,0.10)] border border-[#E8E0D0]/70 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#EEF2FF] text-[#1D4ED8] flex items-center justify-center shrink-0">
                <Briefcase className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#1E242B]">Real Projects</div>
                <div className="text-[11px] text-[#57534E]">Live internships</div>
              </div>
            </motion.div>

            {/* Bottom-Left Floating Badge */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.45 }}
              className="absolute -bottom-5 -left-2 sm:-left-4 bg-white rounded-2xl px-4 py-3 shadow-[0_14px_34px_rgba(30,36,43,0.10)] border border-[#E8E0D0]/70 flex items-center gap-3"
            >
              <div className="w-10 h-10 rounded-xl bg-[#FFF7ED] text-[#C25E1A] flex items-center justify-center shrink-0">
                <Award className="w-4 h-4" />
              </div>
              <div>
                <div className="text-xs font-bold text-[#1E242B]">Certified</div>
                <div className="text-[11px] text-[#57534E]">Industry-recognized</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About / Purpose Section */}
      <section id="about" className="py-16 px-4 sm:px-6 lg:px-8 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.5 }}
            className="max-w-5xl"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#C25E1A] mb-3">
              About Our Training
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-extrabold text-[#1E242B] tracking-tight leading-tight">
              We focus on <span className="text-[#C25E1A]">skills</span>, not just{' '}
              <br className="hidden sm:inline" />
              degrees.
            </h2>
            <p className="mt-5 text-base sm:text-lg text-[#57534E] leading-relaxed max-w-3xl">
              <strong className="text-[#1E242B]">Algoguido Technologies Private Limited</strong> trains aspiring engineers through live production environments, daily pull-request reviews, and verifiable industry certifications — built for the next generation of software professionals.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Interactive Program Pathway Cards */}
      <ProgramPathways
        selectedPathway={selectedPathway}
        onSelectPathway={setSelectedPathway}
        onApplyPathway={handleApplyPathway}
      />

      {/* Interactive Specialization Track Cards */}
      <TrackCards
        selectedTrack={selectedTrack}
        onSelectTrack={handleSelectTrack}
      />

      {/* Eligibility & Fee Estimator */}
      <FeeCalculator
        selectedTrack={selectedTrack}
        onApplyRecommendation={handleApplyRecommendation}
      />

      {/* Admission Form (Unified with /academic-project) */}
      <AdmissionForm
        selectedDomain={selectedTrack}
        defaultProgramType={
          activePathwayObj.programValue === 'Academic Project'
            ? 'Academic Project'
            : 'Industrial Internship'
        }
        source="INDUSTRIAL_PORTAL"
        sectionLabel="04. Admission Form"
        headingPrefix="Apply for"
        headingHighlight="Industrial Training & Internships"
        headingSuffix=""
      />

      {/* FAQ Accordion */}
      <section
        id="faq"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F7F3EB] border-t border-[#E8E0D0]"
      >
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-10"
          >
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#C25E1A] mb-3">
              05. Frequently Asked Questions
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1E242B] tracking-tight">
              Everything you need to{' '}
              <span className="text-[#C25E1A]">know before applying.</span>
            </h2>
          </motion.div>

          <div className="space-y-3">
            {FAQ_DATA.map((item, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={idx}
                  className="rounded-2xl bg-white border border-[#E8E0D0] overflow-hidden shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => setActiveFaq(isOpen ? null : idx)}
                    className="w-full px-6 py-5 text-left flex items-center justify-between gap-4 hover:bg-[#FDFBF7] transition-colors"
                  >
                    <span className="font-display font-bold text-sm sm:text-base text-[#1E242B]">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#8C7A65] shrink-0 transition-transform duration-200 ${
                        isOpen ? 'rotate-180 text-[#C25E1A]' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5 text-sm text-[#57534E] leading-relaxed border-t border-[#E8E0D0]/60 pt-4">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#FDFBF7] border-t border-[#E8E0D0] py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#57534E]">
          <div>
            <span className="font-bold text-[#0F2942]">
              ALGOGUIDO TECHNOLOGIES PRIVATE LIMITED
            </span>{' '}
            • Industrial Training | Paid Internships | Applied Technology
          </div>
          <div className="flex items-center gap-5">
            <Link href="/" className="hover:text-[#1E242B]">
              Home
            </Link>
            <Link href="/academic-project" className="hover:text-[#1E242B]">
              Academic Project
            </Link>
            <Link href="/privacy-policy" className="hover:text-[#1E242B]">
              Privacy Policy
            </Link>
            <Link href="/terms-of-service" className="hover:text-[#1E242B]">
              Terms
            </Link>
          </div>
        </div>
      </footer>

      <FloatingPageNav
        sections={[
          { id: 'about', label: 'About' },
          { id: 'programs', label: 'Programs' },
          { id: 'tracks', label: 'Tracks' },
          { id: 'calculator', label: 'Calculator' },
          { id: 'apply', label: 'Admission Form' },
          { id: 'faq', label: 'FAQ' },
        ]}
      />
    </div>
  );
}
