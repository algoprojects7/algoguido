'use client';

import React from 'react';
import { motion as originalMotion } from 'framer-motion';
import {
  CheckCircle2,
  ClipboardList,
  Cpu,
  FileText,
  Info,
  Compass,
} from 'lucide-react';
import {
  APPROVAL_PROCESS_STEPS,
  MINIMUM_DELIVERABLES,
  SELECTION_GUIDELINES,
  SUGGESTED_TECH_AREAS,
} from './data';

const motion = originalMotion as any;

export default function ProcessAndDeliverables() {
  return (
    <>
      {/* Section 3 & 4: Guidelines & 7-Step Approval Process */}
      <section
        id="process"
        className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F7F3EB] border-y border-[#E8E0D0]"
      >
        <div className="max-w-7xl mx-auto space-y-20">
          {/* Project Selection Guidelines */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mb-10"
            >
              <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#C25E1A] mb-3">
                03. Project Selection Guidelines
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1E242B] tracking-tight">
                Standards for a{' '}
                <span className="text-[#C25E1A]">high-impact submission.</span>
              </h2>
              <p className="mt-3 text-[#57534E] text-base leading-relaxed">
                Candidates should follow these eight principles when choosing, scoping, and documenting their academic project.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {SELECTION_GUIDELINES.map((guideline, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 22 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="bg-[#FDFBF7] border border-[#E8E0D0] rounded-2xl p-5 flex flex-col gap-3 hover:bg-white hover:shadow-sm transition-all"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-[#C25E1A] bg-amber-50 px-2.5 py-1 rounded-lg border border-amber-200/60">
                      Rule 0{idx + 1}
                    </span>
                    <Compass className="w-4 h-4 text-[#8C7A65]" />
                  </div>
                  <p className="text-sm text-[#1E242B] leading-relaxed font-medium">
                    {guideline}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>

          {/* 7-Step Proposal and Approval Process */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mb-10"
            >
              <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#C25E1A] mb-3">
                04. Project Proposal & Approval Process
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1E242B] tracking-tight">
                From domain selection to{' '}
                <span className="text-[#C25E1A]">final demonstration.</span>
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
              {APPROVAL_PROCESS_STEPS.map((item, idx) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.06 }}
                  className="bg-white border border-[#E8E0D0] rounded-3xl p-6 shadow-sm flex flex-col justify-between"
                >
                  <div>
                    <div className="w-10 h-10 rounded-xl bg-[#0F2942] text-white font-display font-bold text-sm flex items-center justify-center mb-4">
                      {item.step}
                    </div>
                    <h3 className="font-display font-bold text-lg text-[#1E242B] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#57534E] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Section 5 & 6: Deliverables & Technology Areas */}
      <section id="deliverables" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FDFBF7]">
        <div className="max-w-7xl mx-auto space-y-20">
          {/* Minimum Project Deliverables */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10"
            >
              <div className="max-w-2xl">
                <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#C25E1A] mb-3">
                  05. Minimum Project Deliverables
                </span>
                <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1E242B] tracking-tight">
                  What every candidate{' '}
                  <span className="text-[#C25E1A]">must deliver.</span>
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#0F2942] bg-[#F7F3EB] px-4 py-2 rounded-full border border-[#E8E0D0]">
                <ClipboardList className="w-4 h-4 text-[#C25E1A]" />
                7 Core Milestones
              </div>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {MINIMUM_DELIVERABLES.map((item, idx) => (
                <motion.div
                  key={item.deliverable}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="rounded-2xl bg-white border border-[#E8E0D0] p-6 flex items-start gap-3.5 shadow-sm"
                >
                  <CheckCircle2 className="w-5 h-5 text-[#C25E1A] shrink-0 mt-0.5" />
                  <div>
                    <h3 className="font-display font-bold text-base text-[#1E242B]">
                      {item.deliverable}
                    </h3>
                    <p className="mt-1 text-sm text-[#57534E] leading-relaxed">
                      {item.expectedContent}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Suggested Technology Areas */}
          <div>
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.5 }}
              className="max-w-2xl mb-10"
            >
              <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#C25E1A] mb-3">
                06. Suggested Technology Areas
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1E242B] tracking-tight">
                Indicative tools &amp;{' '}
                <span className="text-[#C25E1A]">engineering stack.</span>
              </h2>
              <p className="mt-3 text-[#57534E] text-base leading-relaxed">
                The technologies below are indicative examples. The final technology stack is selected according to your project requirements and approved methodology.
              </p>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              {SUGGESTED_TECH_AREAS.map((item, idx) => (
                <motion.div
                  key={item.area}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="rounded-2xl bg-[#F7F3EB] border border-[#E8E0D0] p-5"
                >
                  <div className="flex items-center gap-2 mb-3">
                    <Cpu className="w-4 h-4 text-[#C25E1A]" />
                    <h3 className="font-display font-bold text-sm text-[#1E242B]">
                      {item.area}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {item.tools.map((tool) => (
                      <span
                        key={tool}
                        className="text-xs font-medium px-2.5 py-1 rounded-lg bg-white text-[#57534E] border border-[#E8E0D0]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Important Note (Section 8 from PDF) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="rounded-3xl bg-[#0F2942] text-white p-7 sm:p-9 flex flex-col md:flex-row items-start md:items-center gap-6"
          >
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center shrink-0">
              <Info className="w-6 h-6 text-amber-400" />
            </div>
            <div>
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-amber-300">
                Important Note • Supervisor Review
              </span>
              <p className="mt-1.5 text-sm sm:text-base text-slate-200 leading-relaxed">
                Final project topics and their scope will be confirmed after discussion with the project supervisor. Candidates are encouraged to select topics that support hands-on learning, sound academic practice and practical skill development.
              </p>
            </div>
            <div className="shrink-0 flex items-center gap-2 text-xs text-slate-300 md:ml-auto">
              <FileText className="w-4 h-4 text-amber-300" />
              <span>Selection ≠ Approval</span>
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
