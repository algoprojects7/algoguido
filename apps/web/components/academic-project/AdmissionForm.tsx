'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion as originalMotion } from 'framer-motion';
import {
  CheckCircle2,
  AlertCircle,
  Send,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { PROJECT_DOMAINS, type DomainId } from './data';

const motion = originalMotion as any;

interface AdmissionFormProps {
  selectedDomain?: DomainId | 'all' | string;
  selectedTopic?: string;
  onClearTopic?: () => void;
  defaultProgramType?: 'Academic Project' | 'Industrial Internship';
  source?: 'ACADEMIC_PROJECT' | 'INDUSTRIAL_PORTAL';
  sectionLabel?: string;
  headingPrefix?: string;
  headingHighlight?: string;
  headingSuffix?: string;
}

export default function AdmissionForm({
  selectedDomain = 'all',
  selectedTopic = '',
  onClearTopic,
  defaultProgramType = 'Academic Project',
  source = 'ACADEMIC_PROJECT',
  sectionLabel = '07. Admission Form',
  headingPrefix = 'Submit your',
  headingHighlight = 'Academic Project',
  headingSuffix = 'application.',
}: AdmissionFormProps) {
  const [formData, setFormData] = useState({
    fullName: '',
    gender: 'Male',
    email: '',
    countryCode: '+91',
    phone: '',
    university: '',
    course: '',
    semester: '3rd Year',
    department: '',
    programType: defaultProgramType,
    coverLetter: '',
  });

  React.useEffect(() => {
    setFormData((prev) => ({ ...prev, programType: defaultProgramType }));
  }, [defaultProgramType]);

  const formCardRef = useRef<HTMLDivElement | null>(null);
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedRefId, setSubmittedRefId] = useState('');

  useEffect(() => {
    if (status === 'success' && formCardRef.current) {
      formCardRef.current.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  }, [status]);

  const selectedDomainObj = PROJECT_DOMAINS.find((d) => d.id === selectedDomain);
  const preferredDomainLabel =
    selectedDomainObj?.title ||
    (selectedDomain && selectedDomain !== 'all' ? selectedDomain : '');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (
      !formData.fullName.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !formData.university.trim() ||
      !formData.course.trim() ||
      !formData.department.trim()
    ) {
      setStatus('error');
      setErrorMessage('Please fill in all required fields marked with *.');
      return;
    }

    setStatus('submitting');

    try {
      const formattedPhone = formData.phone.trim()
        ? `${formData.countryCode} ${formData.phone.trim()}`
        : undefined;

      const structuredMessage = [
        '=== Academic Project / Internship Admission Application ===',
        `Program Type: ${formData.programType}`,
        `Gender: ${formData.gender}`,
        `University / College: ${formData.university.trim()}`,
        `Course: ${formData.course.trim()}`,
        `Semester / Year: ${formData.semester}`,
        `Department / Specialization: ${formData.department.trim()}`,
        `Preferred Domain: ${preferredDomainLabel || 'Not specified'}`,
        `Selected Topic: ${selectedTopic || 'To be proposed / discussed'}`,
        `Cover Letter: ${formData.coverLetter.trim() || 'Not provided'}`,
      ].join('\n');

      const leadRes = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.fullName.trim(),
          email: formData.email.trim(),
          phone: formattedPhone,
          company: formData.university.trim(),
          subject: `${formData.programType} Application - ${formData.course.trim()}`,
          source,
          message: structuredMessage,
        }),
      });

      if (!leadRes.ok) {
        const errData = await leadRes.json().catch(() => ({}));
        throw new Error(errData.message || `Failed to submit application (HTTP ${leadRes.status}).`);
      }

      const created = await leadRes.json();
      setSubmittedRefId(created.id || '');
      setStatus('success');

      // Reset form
      setFormData({
        fullName: '',
        gender: 'Male',
        email: '',
        countryCode: '+91',
        phone: '',
        university: '',
        course: '',
        semester: '3rd Year',
        department: '',
        programType: defaultProgramType,
        coverLetter: '',
      });
    } catch (err: any) {
      setStatus('error');
      setErrorMessage(err?.message || 'Failed to submit application. Please try again.');
    }
  };

  return (
    <section
      id="apply"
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
            {sectionLabel}
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1E242B] tracking-tight">
            {headingPrefix}{' '}
            <span className="text-[#C25E1A]">{headingHighlight}</span>{' '}
            {headingSuffix}
          </h2>
          <p className="mt-3 text-[#57534E] text-base max-w-2xl mx-auto leading-relaxed">
            Complete your academic details and submit your application for supervisor review.
          </p>
        </motion.div>

        <motion.div
          ref={formCardRef}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="rounded-3xl bg-white border border-[#E8E0D0] p-6 sm:p-10 shadow-[0_20px_60px_rgba(30,36,43,0.06)]"
        >
          {/* Selected Domain / Topic Banner */}
          {(preferredDomainLabel || selectedTopic) && (
            <div className="mb-7 p-4 rounded-2xl bg-[#FDFBF7] border border-[#E8E0D0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-[#C25E1A] shrink-0 mt-0.5" />
                <div className="text-xs text-[#1E242B]">
                  {preferredDomainLabel && (
                    <div>
                      <span className="font-bold text-[#8C7A65] uppercase tracking-wider">
                        Preferred Domain:{' '}
                      </span>
                      <span className="font-semibold">{preferredDomainLabel}</span>
                    </div>
                  )}
                  {selectedTopic && (
                    <div className="mt-0.5">
                      <span className="font-bold text-[#8C7A65] uppercase tracking-wider">
                        Selected Topic:{' '}
                      </span>
                      <span className="font-semibold text-[#C25E1A]">{selectedTopic}</span>
                    </div>
                  )}
                </div>
              </div>
              {selectedTopic && onClearTopic && (
                <button
                  type="button"
                  onClick={onClearTopic}
                  className="text-xs font-semibold text-[#57534E] hover:text-[#1E242B] underline self-start sm:self-center"
                >
                  Clear topic
                </button>
              )}
            </div>
          )}

          {status === 'success' ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-display font-bold text-[#1E242B]">
                Application Submitted Successfully
              </h3>
              <p className="text-sm text-[#57534E] max-w-md mx-auto leading-relaxed">
                Thank you for applying to Algoguido Technologies. Our academic coordinator and project supervisor will review your application and get back to you shortly.
              </p>
              {submittedRefId && (
                <p className="text-xs font-mono text-[#8C7A65]">
                  Reference ID: {submittedRefId}
                </p>
              )}
              <button
                type="button"
                onClick={() => setStatus('idle')}
                className="mt-2 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0F2942] text-white text-xs font-bold hover:bg-[#1A3B5C] transition-colors"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Row 1: Full Name & Gender */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#4B5563] tracking-wide uppercase">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="fullName"
                    required
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Jane Doe"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A] transition-all"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#4B5563] tracking-wide uppercase">
                    Gender *
                  </label>
                  <select
                    name="gender"
                    required
                    value={formData.gender}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A] transition-all"
                  >
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              {/* Row 2: Email Address & Phone Number */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#4B5563] tracking-wide uppercase">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="jane@example.com"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A] transition-all"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#4B5563] tracking-wide uppercase">
                    Mobile/WhatsApp Number *
                  </label>
                  <div className="flex gap-2">
                    <select
                      name="countryCode"
                      value={formData.countryCode}
                      onChange={handleChange}
                      className="w-[104px] shrink-0 rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-3 py-3 text-sm text-[#1E242B] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A] transition-all"
                    >
                      <option value="+91">IN +91</option>
                      <option value="+1">US +1</option>
                      <option value="+44">UK +44</option>
                      <option value="+971">AE +971</option>
                      <option value="+65">SG +65</option>
                    </select>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleChange}
                      placeholder="XXXXX XXXXX"
                      className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A] transition-all"
                    />
                  </div>
                </div>
              </div>

              {/* Row 3: University / College & Course */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#4B5563] tracking-wide uppercase">
                    University / College *
                  </label>
                  <input
                    type="text"
                    name="university"
                    required
                    value={formData.university}
                    onChange={handleChange}
                    placeholder="Tezpur University"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A] transition-all"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#4B5563] tracking-wide uppercase">
                    Course *
                  </label>
                  <input
                    type="text"
                    name="course"
                    required
                    value={formData.course}
                    onChange={handleChange}
                    placeholder="e.g. B.Tech Computer Science"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A] transition-all"
                  />
                </div>
              </div>

              {/* Row 4: Semester / Year & Department / Specialization */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#4B5563] tracking-wide uppercase">
                    Semester / Year *
                  </label>
                  <select
                    name="semester"
                    required
                    value={formData.semester}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A] transition-all"
                  >
                    <option value="1st Year">1st Year</option>
                    <option value="2nd Year">2nd Year</option>
                    <option value="3rd Year">3rd Year</option>
                    <option value="4th Year">4th Year</option>
                    <option value="Postgraduate">Postgraduate</option>
                    <option value="Faculty / Graduated">Faculty / Graduated</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#4B5563] tracking-wide uppercase">
                    Department / Specialization *
                  </label>
                  <input
                    type="text"
                    name="department"
                    required
                    value={formData.department}
                    onChange={handleChange}
                    placeholder="Computer Science & Engineering"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A] transition-all"
                  />
                </div>
              </div>

              {/* Row 5: Program Type * (2 items, Academic Project default) */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-[#4B5563] tracking-wide uppercase">
                  Program Type *
                </label>
                <select
                  name="programType"
                  required
                  value={formData.programType}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A] transition-all"
                >
                  <option value="Academic Project">Academic Project</option>
                  <option value="Industrial Internship">Industrial Internship</option>
                </select>
              </div>

              {/* Row 6: Cover Letter (optional) */}
              <div className="flex flex-col gap-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-[#4B5563] tracking-wide uppercase">
                    Cover Letter{' '}
                    <span className="text-[#8C7A65] font-normal normal-case">(optional)</span>
                  </label>
                  <span className="text-[11px] text-[#8C7A65]">
                    {formData.coverLetter.length} / 2000
                  </span>
                </div>
                <textarea
                  name="coverLetter"
                  rows={5}
                  maxLength={2000}
                  value={formData.coverLetter}
                  onChange={handleChange}
                  placeholder="Tell us about yourself, your motivation for applying, your relevant skills and what you hope to contribute to the program..."
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A] transition-all resize-none leading-relaxed"
                />
                <p className="text-[11px] text-[#8C7A65]">
                  Min 100 characters recommended. Max 2000 characters.
                </p>
              </div>

              {status === 'error' && errorMessage && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={status === 'submitting'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D97706] to-[#C25E1A] text-white font-bold text-sm shadow-lg shadow-amber-900/15 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === 'submitting' ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Submitting Application...
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    Submit Application
                  </>
                )}
              </button>
            </form>
          )}
        </motion.div>
      </div>
    </section>
  );
}
