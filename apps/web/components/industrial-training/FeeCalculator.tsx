'use client';

import React, { useState } from 'react';
import { motion as originalMotion } from 'framer-motion';
import { Calculator, ArrowRight, Sparkles, Clock, Coins } from 'lucide-react';

const motion = originalMotion as any;

interface FeeCalculatorProps {
  selectedTrack: string;
  onApplyRecommendation: (track: string) => void;
}

export default function FeeCalculator({
  selectedTrack,
  onApplyRecommendation,
}: FeeCalculatorProps) {
  const [calcStatus, setCalcStatus] = useState('Final Year Student');
  const [calcTrack, setCalcTrack] = useState(selectedTrack || 'AI & Machine Learning');
  const [calcExperience, setCalcExperience] = useState('Intermediate (Built minor projects)');

  // Sync if user clicks a track card above
  React.useEffect(() => {
    if (selectedTrack) {
      setCalcTrack(selectedTrack);
    }
  }, [selectedTrack]);

  const getCalculatorResult = () => {
    const result = {
      program: 'Industry Internship Pathway',
      fee: '₹8,000 – ₹15,000 (one-time)',
      duration: '3 to 6 Months',
      recommendation: 'Full-Stack Engineering or AI Agents Track',
    };

    if (calcStatus === 'Recent Graduate' || calcStatus === 'Working Professional') {
      result.fee = '₹10,000 – ₹15,000 (one-time)';
    }

    if (calcTrack === 'Civil Engineering (Offcampus)') {
      result.program = 'Industrial Training in Civil Engineering (Off-Campus)';
      result.fee = '₹3,000 – ₹6,000 (one-time)';
      result.duration = '4 to 12 Weeks';
      result.recommendation =
        'Off-Campus Civil Engineering & Site Execution Track (AutoCAD, Estimation & BOQ, QA/QC)';
    } else if (calcTrack === 'AI & Machine Learning') {
      result.recommendation = 'AI Research & Intelligent Systems Track (LLMs, RAG, PyTorch)';
    } else if (calcTrack === 'Data Science & Analytics') {
      result.recommendation = 'Data Science & Analytics Track (BigQuery, Spark, BI)';
    } else if (calcTrack === 'Network Security and Cyber Analytics') {
      result.recommendation =
        'Network Security & Cyber Analytics Track (Wireshark, Wazuh, Suricata, SIEM)';
    } else if (calcTrack === 'Cloud & DevOps') {
      result.recommendation = 'Cloud & Cyber Security Track (GCP, Docker, Wazuh)';
    } else {
      result.recommendation = 'Full-Stack Engineering Track (Next.js, NestJS, PostgreSQL)';
    }

    if (
      calcExperience === 'Beginner (Familiar with syntax)' &&
      calcTrack !== 'Civil Engineering (Offcampus)'
    ) {
      result.program = 'Professional Training & Project Guidance';
      result.fee = '₹5,000 – ₹8,000 (one-time)';
      result.duration = '8 to 12 Weeks';
    }

    return result;
  };

  const calcResult = getCalculatorResult();

  return (
    <section
      id="calculator"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-[#F7F3EB] border-y border-[#E8E0D0]"
    >
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#C25E1A] mb-3">
            03. Eligibility &amp; Fee Estimator
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1E242B] tracking-tight">
            Find your recommended{' '}
            <span className="text-[#C25E1A]">pathway &amp; fee tier.</span>
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="rounded-3xl bg-white border border-[#E8E0D0] p-6 sm:p-10 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
        >
          <div className="lg:col-span-6 space-y-5">
            <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0F2942]">
              <Calculator className="w-4 h-4 text-[#C25E1A]" />
              Configure Your Profile
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[#4B5563] uppercase tracking-wide">
                Current Academic / Career Status
              </label>
              <select
                value={calcStatus}
                onChange={(e) => setCalcStatus(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A]"
              >
                <option value="Final Year Student">Final Year Student</option>
                <option value="Pre-Final Year Student">Pre-Final Year Student</option>
                <option value="Recent Graduate">Recent Graduate</option>
                <option value="Working Professional">Working Professional</option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[#4B5563] uppercase tracking-wide">
                Preferred Specialization Track
              </label>
              <select
                value={calcTrack}
                onChange={(e) => setCalcTrack(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A]"
              >
                <option value="AI & Machine Learning">AI &amp; Machine Learning</option>
                <option value="Data Science & Analytics">Data Science &amp; Analytics</option>
                <option value="Full-Stack Engineering">Full-Stack Engineering</option>
                <option value="Cloud & DevOps">Cloud &amp; DevOps</option>
                <option value="Network Security and Cyber Analytics">
                  Network Security and Cyber Analytics
                </option>
                <option value="Civil Engineering (Offcampus)">
                  Civil Engineering (Offcampus)
                </option>
              </select>
            </div>

            <div className="flex flex-col gap-2">
              <label className="text-xs font-bold text-[#4B5563] uppercase tracking-wide">
                Current Coding Experience
              </label>
              <select
                value={calcExperience}
                onChange={(e) => setCalcExperience(e.target.value)}
                className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A]"
              >
                <option value="Beginner (Familiar with syntax)">
                  Beginner (Familiar with syntax)
                </option>
                <option value="Intermediate (Built minor projects)">
                  Intermediate (Built minor projects)
                </option>
                <option value="Advanced (Production / Git experience)">
                  Advanced (Production / Git experience)
                </option>
              </select>
            </div>
          </div>

          <div className="lg:col-span-6 rounded-2xl bg-[#FDFBF7] border border-[#E8E0D0] p-6 sm:p-7 space-y-5">
            <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#C25E1A] bg-amber-50 px-3 py-1 rounded-full border border-amber-200/70">
              <Sparkles className="w-3.5 h-3.5" />
              Recommended Pathway
            </div>

            <div>
              <h3 className="text-xl font-display font-bold text-[#1E242B]">
                {calcResult.program}
              </h3>
              <p className="mt-1 text-sm text-[#57534E] leading-relaxed">
                {calcResult.recommendation}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-3 border-t border-[#E8E0D0]">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C7A65] flex items-center gap-1">
                  <Coins className="w-3.5 h-3.5 text-[#C25E1A]" />
                  Program Fee
                </span>
                <div className="mt-1 text-base font-display font-bold text-[#1E242B]">
                  {calcResult.fee}
                </div>
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#8C7A65] flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#0F2942]" />
                  Duration
                </span>
                <div className="mt-1 text-base font-display font-bold text-[#1E242B]">
                  {calcResult.duration}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onApplyRecommendation(calcTrack)}
              className="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#0F2942] hover:bg-[#1A3B5C] text-white text-xs font-bold transition-colors"
            >
              Proceed with this Track
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
