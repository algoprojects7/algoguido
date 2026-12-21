'use client';

import React from 'react';
import { motion as originalMotion } from 'framer-motion';
import {
  BarChart3,
  BrainCircuit,
  ShieldCheck,
  Globe,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { PROJECT_DOMAINS, type DomainId, type ProjectDomain } from './data';

const motion = originalMotion as any;

const DOMAIN_ICONS: Record<DomainId, React.ComponentType<{ className?: string }>> = {
  'data-science': BarChart3,
  'ai-ml': BrainCircuit,
  'network-security': ShieldCheck,
  'web-tech': Globe,
};

interface DomainCardsProps {
  selectedDomain: DomainId | 'all';
  onSelectDomain: (domainId: DomainId) => void;
}

export default function DomainCards({
  selectedDomain,
  onSelectDomain,
}: DomainCardsProps) {
  return (
    <section id="domains" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F7F3EB] border-y border-[#E8E0D0]">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#C25E1A] mb-3">
              01. Project Domains
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1E242B] tracking-tight">
              Choose a domain built for{' '}
              <span className="text-[#C25E1A]">real-world problem solving.</span>
            </h2>
            <p className="mt-3 text-[#57534E] text-base leading-relaxed">
              Select any domain card below to inspect its scope and filter the suggested topic catalogue.
            </p>
          </div>
          <div className="text-xs font-semibold text-[#57534E] bg-[#FDFBF7] px-4 py-2.5 rounded-full border border-[#E8E0D0] w-fit">
            Click a card to explore topics
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROJECT_DOMAINS.map((domain: ProjectDomain, index: number) => {
            const Icon = DOMAIN_ICONS[domain.id];
            const isActive = selectedDomain === domain.id;

            return (
              <motion.button
                key={domain.id}
                type="button"
                onClick={() => onSelectDomain(domain.id)}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                whileTap={{ scale: 0.99 }}
                className={`group text-left rounded-3xl p-7 sm:p-8 transition-all duration-300 border ${
                  isActive
                    ? 'bg-white border-[#C25E1A] ring-2 ring-[#C25E1A]/20 shadow-[0_20px_50px_rgba(194,94,26,0.10)]'
                    : 'bg-[#FDFBF7] border-[#E8E0D0] hover:bg-white hover:border-[#D6C9B2] hover:shadow-[0_16px_40px_rgba(30,36,43,0.06)]'
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-[#C25E1A] text-white'
                          : 'bg-[#F7F3EB] text-[#0F2942] group-hover:bg-[#C25E1A]/10 group-hover:text-[#C25E1A]'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#8C7A65]">
                        Domain {domain.number}
                      </span>
                      <h3 className="text-xl font-display font-bold text-[#1E242B] leading-snug">
                        {domain.title}
                      </h3>
                    </div>
                  </div>
                  <span
                    className={`shrink-0 inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold ${
                      isActive
                        ? 'bg-[#C25E1A]/10 text-[#C25E1A]'
                        : 'bg-[#F7F3EB] text-[#57534E]'
                    }`}
                  >
                    {isActive && <CheckCircle2 className="w-3.5 h-3.5" />}
                    {domain.topicCount} Topics
                  </span>
                </div>

                <p className="text-sm text-[#57534E] leading-relaxed mb-6">
                  {domain.scope}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E8E0D0]/70">
                  <div className="flex flex-wrap gap-2">
                    {domain.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-[#F7F3EB] text-[#1E242B] border border-[#E8E0D0]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold transition-transform group-hover:translate-x-1 ${
                      isActive ? 'text-[#C25E1A]' : 'text-[#0F2942]'
                    }`}
                  >
                    {isActive ? 'Viewing Topics' : 'Explore Topics'}
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
