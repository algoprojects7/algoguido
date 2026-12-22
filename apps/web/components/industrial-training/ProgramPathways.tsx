'use client';

import React from 'react';
import { motion as originalMotion } from 'framer-motion';
import {
  Coins,
  Award,
  GraduationCap,
  Building2,
  CheckCircle2,
  ArrowRight,
  Clock,
} from 'lucide-react';
import { PROGRAM_PATHWAYS, type PathwayId } from './data';

const motion = originalMotion as any;

const PATHWAY_ICONS: Record<PathwayId, React.ComponentType<{ className?: string }>> = {
  internship: Coins,
  professional: Award,
  industrial: GraduationCap,
  'civil-offcampus': Building2,
};

interface ProgramPathwaysProps {
  selectedPathway: PathwayId;
  onSelectPathway: (id: PathwayId) => void;
  onApplyPathway: (id: PathwayId) => void;
}

export default function ProgramPathways({
  selectedPathway,
  onSelectPathway,
  onApplyPathway,
}: ProgramPathwaysProps) {
  const active =
    PROGRAM_PATHWAYS.find((p) => p.id === selectedPathway) || PROGRAM_PATHWAYS[0];

  return (
    <section
      id="programs"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F7F3EB] border-y border-[#E8E0D0]"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="max-w-2xl">
            <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#C25E1A] mb-3">
              01. Program Pathways
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1E242B] tracking-tight">
              Choose a pathway built for{' '}
              <span className="text-[#C25E1A]">real engineering growth.</span>
            </h2>
            <p className="mt-3 text-[#57534E] text-base leading-relaxed">
              Select a program card below to inspect fee structure, duration, mentorship model, and deliverables.
            </p>
          </div>
          <div className="text-xs font-semibold text-[#57534E] bg-[#FDFBF7] px-4 py-2.5 rounded-full border border-[#E8E0D0] w-fit">
            Click a pathway to inspect details
          </div>
        </motion.div>

        {/* 4 Interactive Pathway Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {PROGRAM_PATHWAYS.map((pathway, idx) => {
            const Icon = PATHWAY_ICONS[pathway.id];
            const isActive = selectedPathway === pathway.id;

            return (
              <motion.button
                key={pathway.id}
                type="button"
                onClick={() => onSelectPathway(pathway.id)}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className={`group text-left rounded-3xl p-6 sm:p-7 transition-all duration-300 border flex flex-col justify-between ${
                  isActive
                    ? 'bg-white border-[#C25E1A] ring-2 ring-[#C25E1A]/20 shadow-[0_20px_50px_rgba(194,94,26,0.10)]'
                    : 'bg-[#FDFBF7] border-[#E8E0D0] hover:bg-white hover:border-[#D6C9B2]'
                }`}
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div
                      className={`w-11 h-11 rounded-2xl flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-[#C25E1A] text-white'
                          : 'bg-[#F7F3EB] text-[#0F2942] group-hover:bg-[#C25E1A]/10 group-hover:text-[#C25E1A]'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className="text-[11px] font-bold uppercase tracking-widest text-[#8C7A65]">
                      Pathway {pathway.number}
                    </span>
                  </div>

                  <span className="inline-block text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full bg-[#F7F3EB] text-[#0F2942] border border-[#E8E0D0] mb-2.5">
                    {pathway.tag}
                  </span>
                  <h3 className="text-lg font-display font-bold text-[#1E242B] leading-snug">
                    {pathway.title}
                  </h3>
                </div>

                <div className="mt-5 pt-4 border-t border-[#E8E0D0]/70 flex items-center justify-between text-xs">
                  <span className="font-bold text-[#C25E1A]">{pathway.feeRange}</span>
                  <span className="inline-flex items-center gap-1 text-[#57534E] font-medium">
                    <Clock className="w-3.5 h-3.5" />
                    {pathway.duration}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Active Pathway Detail Panel */}
        <motion.div
          key={active.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="rounded-3xl bg-white border border-[#E8E0D0] p-6 sm:p-9 shadow-sm"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-4">
              <span className="inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-[#C25E1A]">
                {active.tag}
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-[#1E242B]">
                {active.title}
              </h3>
              <p className="text-sm sm:text-base text-[#57534E] leading-relaxed">
                {active.description}
              </p>
              <button
                type="button"
                onClick={() => onApplyPathway(active.id)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#D97706] to-[#C25E1A] text-white text-xs font-bold shadow-md shadow-amber-900/10 hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                Apply for {active.programValue}
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {active.features.map((feat, i) => (
                <div
                  key={i}
                  className="p-4 rounded-2xl bg-[#FDFBF7] border border-[#E8E0D0] flex items-start gap-2.5"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#C25E1A] shrink-0 mt-0.5" />
                  <span className="text-sm text-[#1E242B] leading-relaxed">{feat}</span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
