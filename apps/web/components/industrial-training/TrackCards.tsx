'use client';

import React from 'react';
import { motion as originalMotion } from 'framer-motion';
import {
  Brain,
  Database,
  Code,
  ShieldCheck,
  ShieldAlert,
  Building2,
  ArrowRight,
  CheckCircle2,
} from 'lucide-react';
import { TECH_TRACKS, type TrackId } from './data';

const motion = originalMotion as any;

const TRACK_ICONS: Record<TrackId, React.ComponentType<{ className?: string }>> = {
  'ai-ml': Brain,
  'data-science': Database,
  'fullstack-cloud': Code,
  'security-devops': ShieldCheck,
  'network-security': ShieldAlert,
  'civil-engineering': Building2,
};

interface TrackCardsProps {
  selectedTrack: string;
  onSelectTrack: (trackFormValue: string) => void;
}

export default function TrackCards({
  selectedTrack,
  onSelectTrack,
}: TrackCardsProps) {
  return (
    <section id="tracks" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FDFBF7]">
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
              02. Specialization Tracks
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1E242B] tracking-tight">
              Industry tracks aligned with{' '}
              <span className="text-[#C25E1A]">live production teams.</span>
            </h2>
            <p className="mt-3 text-[#57534E] text-base leading-relaxed">
              Click any track to pre-select it in the Eligibility Calculator and Enrollment Form below.
            </p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {TECH_TRACKS.map((track, index) => {
            const Icon = TRACK_ICONS[track.id];
            const isActive = selectedTrack === track.formValue;

            return (
              <motion.button
                key={track.id}
                type="button"
                onClick={() => onSelectTrack(track.formValue)}
                initial={{ opacity: 0, y: 26 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                whileHover={{ y: -4 }}
                className={`group text-left rounded-3xl p-7 sm:p-8 transition-all duration-300 border ${
                  isActive
                    ? 'bg-white border-[#C25E1A] ring-2 ring-[#C25E1A]/20 shadow-[0_20px_50px_rgba(194,94,26,0.10)]'
                    : 'bg-[#F7F3EB] border-[#E8E0D0] hover:bg-white hover:border-[#D6C9B2] hover:shadow-[0_16px_40px_rgba(30,36,43,0.06)]'
                }`}
              >
                <div className="flex items-start justify-between gap-4 mb-4">
                  <div className="flex items-center gap-3.5">
                    <div
                      className={`w-12 h-12 rounded-2xl flex items-center justify-center transition-colors ${
                        isActive
                          ? 'bg-[#C25E1A] text-white'
                          : 'bg-white text-[#0F2942] border border-[#E8E0D0] group-hover:bg-[#C25E1A]/10 group-hover:text-[#C25E1A]'
                      }`}
                    >
                      <Icon className="w-6 h-6" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-widest text-[#8C7A65]">
                        Track {track.number}
                      </span>
                      <h3 className="text-xl font-display font-bold text-[#1E242B]">
                        {track.title}
                      </h3>
                    </div>
                  </div>

                  {isActive && (
                    <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold bg-[#C25E1A]/10 text-[#C25E1A]">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Selected
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#57534E] leading-relaxed mb-6">
                  {track.scope}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-[#E8E0D0]/70">
                  <div className="flex flex-wrap gap-2">
                    {track.stack.map((tech) => (
                      <span
                        key={tech}
                        className="text-[11px] font-medium px-2.5 py-1 rounded-lg bg-white text-[#1E242B] border border-[#E8E0D0]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <span
                    className={`inline-flex items-center gap-1 text-xs font-bold transition-transform group-hover:translate-x-1 ${
                      isActive ? 'text-[#C25E1A]' : 'text-[#0F2942]'
                    }`}
                  >
                    Select Track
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
