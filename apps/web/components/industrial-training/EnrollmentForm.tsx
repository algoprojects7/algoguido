'use client';

import React, { useEffect, useRef, useState } from 'react';
import { motion as originalMotion, AnimatePresence } from 'framer-motion';
import {
  Send,
  Loader2,
  CheckCircle2,
  AlertCircle,
  Upload,
  FileText,
  X,
} from 'lucide-react';

const motion = originalMotion as any;

const MAX_PDF_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

interface EnrollmentFormProps {
  selectedProgramType: string;
  selectedTrack: string;
}

export default function EnrollmentForm({
  selectedProgramType,
  selectedTrack,
}: EnrollmentFormProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    countryCode: '+91',
    phone: '',
    organization: '',
    status: 'Final Year Student',
    program: selectedProgramType || 'Industrial Internship',
    track: selectedTrack || 'AI & Machine Learning',
    profileLink: '',
    message: '',
  });

  const [hodFile, setHodFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState('');
  const [flashAlert, setFlashAlert] = useState<string | null>(null);
  const [formStatus, setFormStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');

  const triggerFlashAlert = (msg: string) => {
    setFlashAlert(msg);
    setTimeout(() => {
      setFlashAlert((prev) => (prev === msg ? null : prev));
    }, 6000);
  };

  useEffect(() => {
    if (selectedProgramType) {
      setFormData((prev) => ({ ...prev, program: selectedProgramType }));
    }
  }, [selectedProgramType]);

  useEffect(() => {
    if (selectedTrack) {
      setFormData((prev) => ({ ...prev, track: selectedTrack }));
    }
  }, [selectedTrack]);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleFileSelect = (file: File | undefined | null) => {
    if (!file) return;
    setFileError('');

    const isPdf =
      file.type === 'application/pdf' || file.name.toLowerCase().endsWith('.pdf');
    if (!isPdf) {
      const msg = 'Only PDF files (.pdf) are accepted.';
      setFileError(msg);
      triggerFlashAlert(msg);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    if (file.size > MAX_PDF_SIZE_BYTES) {
      const sizeMb = (file.size / (1024 * 1024)).toFixed(2);
      const msg = `Selected PDF (${sizeMb} MB) exceeds the 10 MB maximum size limit. Please compress or choose a smaller PDF.`;
      setFileError(msg);
      triggerFlashAlert(msg);
      if (fileInputRef.current) fileInputRef.current.value = '';
      return;
    }
    setHodFile(file);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (fileError) {
      setFormStatus('error');
      setErrorMessage(fileError);
      triggerFlashAlert(fileError);
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.phone.trim()) {
      setFormStatus('error');
      setErrorMessage('Please fill in all required fields (Name, Email, Phone).');
      return;
    }

    setFormStatus('submitting');

    try {
      let hodLetterUrl = '';
      if (hodFile) {
        const uploadBody = new FormData();
        uploadBody.append('file', hodFile);
        const uploadRes = await fetch('/api/uploads?type=pdf', {
          method: 'POST',
          body: uploadBody,
        });
        if (!uploadRes.ok) {
          if (uploadRes.status === 413) {
            throw new Error('PDF exceeds Vercel 4.5 MB serverless upload limit. Please upload a smaller PDF or configure BLOB_READ_WRITE_TOKEN.');
          }
          const errData = await uploadRes.json().catch(() => ({}));
          throw new Error(errData.message || 'Failed to upload HoD Forwarding Letter PDF.');
        }
        const uploadResult = await uploadRes.json();
        hodLetterUrl = uploadResult.url || '';
      }

      const messageContent = [
        '=== Industrial/Professional Training & Internship Application ===',
        `Program Type: ${formData.program}`,
        `Preferred Track: ${formData.track}`,
        `Current Status: ${formData.status}`,
        `University / College: ${formData.organization.trim() || 'Not provided'}`,
        `GitHub/LinkedIn/Portfolio: ${formData.profileLink.trim() || 'Not provided'}`,
        ...(hodLetterUrl
          ? [
              `HoD Forwarding Letter PDF: ${hodLetterUrl}`,
              `HoD Letter File Name: ${hodFile?.name || 'document.pdf'}`,
            ]
          : []),
        `Details/Notes: ${formData.message.trim() || 'None'}`,
      ].join('\n');

      const res = await fetch('/api/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: `${formData.countryCode} ${formData.phone.trim()}`,
          company: formData.organization.trim() || undefined,
          subject: `${formData.program} - ${formData.track}`,
          source: 'INDUSTRIAL_PORTAL',
          message: messageContent,
        }),
      });

      if (!res.ok) {
        if (res.status === 413) {
          throw new Error('PDF payload exceeds Vercel 4.5 MB serverless limit (set BLOB_READ_WRITE_TOKEN on API or use a smaller PDF).');
        }
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || `Failed to submit application (HTTP ${res.status}). Please try again.`);
      }

      setFormStatus('success');
      setFormData({
        name: '',
        email: '',
        countryCode: '+91',
        phone: '',
        organization: '',
        status: 'Final Year Student',
        program: 'Industrial Internship',
        track: 'AI & Machine Learning',
        profileLink: '',
        message: '',
      });
      setHodFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
    } catch (err: any) {
      setFormStatus('error');
      setErrorMessage(err.message || 'Something went wrong. Please try again.');
    }
  };

  return (
    <section id="apply" className="py-20 px-4 sm:px-6 lg:px-8 bg-[#FDFBF7]">
      <AnimatePresence>
        {flashAlert && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{
              opacity: 1,
              y: 0,
              scale: [1, 1.02, 1, 1.02, 1],
            }}
            exit={{ opacity: 0, y: -16, scale: 0.95 }}
            transition={{ duration: 0.55 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-[100] w-[92%] max-w-lg rounded-2xl bg-red-600 text-white px-5 py-4 shadow-2xl border-2 border-red-200 flex items-start gap-3"
          >
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 animate-pulse" />
            <div className="text-xs sm:text-sm font-bold leading-snug flex-grow">
              {flashAlert}
            </div>
            <button
              type="button"
              onClick={() => setFlashAlert(null)}
              className="p-1 rounded-lg hover:bg-red-700 transition-colors shrink-0"
              aria-label="Dismiss alert"
            >
              <X className="w-4 h-4" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="text-center mb-10"
        >
          <span className="inline-block text-xs font-bold uppercase tracking-[0.18em] text-[#C25E1A] mb-3">
            04. Enroll for Intake 2026
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1E242B] tracking-tight">
            Apply for{' '}
            <span className="text-[#C25E1A]">Industrial Training &amp; Internships.</span>
          </h2>
          <p className="mt-3 text-[#57534E] text-base max-w-2xl mx-auto leading-relaxed">
            Submit your details below. Our engineering leads review applications within 48 hours and send onboarding instructions.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="rounded-3xl bg-white border border-[#E8E0D0] p-6 sm:p-10 shadow-[0_20px_60px_rgba(30,36,43,0.06)]"
        >
          {formStatus === 'success' ? (
            <div className="py-10 text-center space-y-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 border border-emerald-200 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-7 h-7" />
              </div>
              <h3 className="text-2xl font-display font-bold text-[#1E242B]">
                Application Received
              </h3>
              <p className="text-sm text-[#57534E] max-w-md mx-auto leading-relaxed">
                Thank you for applying to Algoguido Technologies. Our tech leads will review your profile and reach out with selection confirmation.
              </p>
              <button
                type="button"
                onClick={() => setFormStatus('idle')}
                className="mt-2 inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#0F2942] text-white text-xs font-bold hover:bg-[#1A3B5C] transition-colors"
              >
                Submit Another Application
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#4B5563] uppercase tracking-wide">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Jane Doe"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A]"
                  />
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#4B5563] uppercase tracking-wide">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="jane@example.com"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#4B5563] uppercase tracking-wide">
                    Mobile/WhatsApp Number *
                  </label>
                  <div className="flex gap-2">
                    <select
                      name="countryCode"
                      value={formData.countryCode}
                      onChange={handleInputChange}
                      className="w-[104px] shrink-0 rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-3 py-3 text-sm text-[#1E242B] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A]"
                    >
                      <option value="+91">IN +91</option>
                      <option value="+1">US +1</option>
                      <option value="+44">UK +44</option>
                      <option value="+971">AE +971</option>
                    </select>
                    <input
                      type="tel"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="XXXXX XXXXX"
                      className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A]"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#4B5563] uppercase tracking-wide">
                    University / College / Organization
                  </label>
                  <input
                    type="text"
                    name="organization"
                    value={formData.organization}
                    onChange={handleInputChange}
                    placeholder="Tezpur University"
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#4B5563] uppercase tracking-wide">
                    Current Status *
                  </label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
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
                    Program Type *
                  </label>
                  <select
                    name="program"
                    value={formData.program}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A]"
                  >
                    <option value="Industrial Internship">Industrial Internship</option>
                    <option value="Professional Training">Professional Training</option>
                    <option value="Academic Project">Academic Project</option>
                    <option value="Industrial Training - Civil Engineering (Offcampus)">
                      Industrial Training - Civil Engineering (Offcampus)
                    </option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label className="text-xs font-bold text-[#4B5563] uppercase tracking-wide">
                    Preferred Track *
                  </label>
                  <select
                    name="track"
                    value={formData.track}
                    onChange={handleInputChange}
                    className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A]"
                  >
                    <option value="AI & Machine Learning">AI &amp; Machine Learning</option>
                    <option value="Data Science & Analytics">Data Science &amp; Analytics</option>
                    <option value="Full-Stack Engineering">Full-Stack Engineering</option>
                    <option value="Network Security and Cyber Analytics">
                      Network Security and Cyber Analytics
                    </option>
                    <option value="Civil Engineering (Offcampus)">
                      Civil Engineering (Offcampus)
                    </option>
                  </select>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-[#4B5563] uppercase tracking-wide">
                  GitHub / LinkedIn / Portfolio{' '}
                  <span className="text-[#8C7A65] font-normal normal-case">(optional)</span>
                </label>
                <input
                  type="url"
                  name="profileLink"
                  value={formData.profileLink}
                  onChange={handleInputChange}
                  placeholder="https://github.com/username"
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A]"
                />
              </div>

              {/* Optional HoD Forwarding Letter PDF */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-[#4B5563] uppercase tracking-wide">
                  Forwarding letter signed by HoD{' '}
                  <span className="text-[#8C7A65] font-normal normal-case">
                    (optional for internship, PDF max 10 MB)
                  </span>
                </label>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={(e) => handleFileSelect(e.target.files?.[0])}
                  className="hidden"
                />
                {!hodFile ? (
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="rounded-2xl border border-dashed border-[#D6C9B2] bg-[#FAFBFD] hover:border-[#C25E1A] hover:bg-[#FDFBF7] px-4 py-4 text-left flex items-center gap-3 transition-colors"
                  >
                    <Upload className="w-5 h-5 text-[#C25E1A] shrink-0" />
                    <div>
                      <div className="text-xs font-semibold text-[#1E242B]">
                        Attach HoD Forwarding Letter (.pdf)
                      </div>
                      <div className="text-[11px] text-[#8C7A65]">
                        Recommended if applying for university-aligned industrial project credit
                      </div>
                    </div>
                  </button>
                ) : (
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E8E0D0] bg-[#FDFBF7] px-4 py-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <FileText className="w-5 h-5 text-[#C25E1A] shrink-0" />
                      <span className="text-xs font-semibold text-[#1E242B] truncate">
                        {hodFile.name}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setHodFile(null);
                        setFileError('');
                        if (fileInputRef.current) fileInputRef.current.value = '';
                      }}
                      className="p-1 rounded-lg text-[#57534E] hover:text-red-600"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>
                )}
                {fileError && (
                  <motion.div
                    role="alert"
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: [0.4, 1, 0.5, 1] }}
                    transition={{ duration: 0.6 }}
                    className="p-3 rounded-xl bg-red-50 border border-red-300 text-xs font-bold text-red-700 flex items-center gap-2 mt-1"
                  >
                    <AlertCircle className="w-4 h-4 shrink-0 animate-pulse" />
                    <span>{fileError}</span>
                  </motion.div>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-[#4B5563] uppercase tracking-wide">
                  Cover Letter / Notes{' '}
                  <span className="text-[#8C7A65] font-normal normal-case">(optional)</span>
                </label>
                <textarea
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Share your background, relevant skills, or preferred start date..."
                  className="w-full rounded-xl border border-[#E2E8F0] bg-[#FAFBFD] px-4 py-3 text-sm text-[#1E242B] placeholder:text-[#94A3B8] focus:outline-none focus:ring-2 focus:ring-[#C25E1A]/30 focus:border-[#C25E1A] resize-none"
                />
              </div>

              {formStatus === 'error' && errorMessage && (
                <div className="p-4 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs font-semibold flex items-center gap-2">
                  <AlertCircle className="w-4 h-4 shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}

              <button
                type="submit"
                disabled={formStatus === 'submitting'}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 px-8 py-3.5 rounded-full bg-gradient-to-r from-[#D97706] to-[#C25E1A] text-white font-bold text-sm shadow-lg shadow-amber-900/15 hover:shadow-xl hover:-translate-y-0.5 transition-all disabled:opacity-60"
              >
                {formStatus === 'submitting' ? (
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
