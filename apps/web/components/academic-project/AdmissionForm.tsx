'use client';

import React, { useRef, useState } from 'react';
import { motion as originalMotion, AnimatePresence } from 'framer-motion';
import {
  Upload,
  FileText,
  X,
  CheckCircle2,
  AlertCircle,
  Send,
  Loader2,
  Sparkles,
} from 'lucide-react';
import { PROJECT_DOMAINS, type DomainId } from './data';

const motion = originalMotion as any;

const MAX_PDF_SIZE_BYTES = 10 * 1024 * 1024; // 10 MB

interface AdmissionFormProps {
  selectedDomain: DomainId | 'all';
  selectedTopic: string;
  onClearTopic: () => void;
}

export default function AdmissionForm({
  selectedDomain,
  selectedTopic,
  onClearTopic,
}: AdmissionFormProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);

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
    programType: 'Academic Project',
    coverLetter: '',
  });

  const [hodFile, setHodFile] = useState<File | null>(null);
  const [fileError, setFileError] = useState('');
  const [flashAlert, setFlashAlert] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const triggerFlashAlert = (msg: string) => {
    setFlashAlert(msg);
    setTimeout(() => {
      setFlashAlert((prev) => (prev === msg ? null : prev));
    }, 6000);
  };

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedRefId, setSubmittedRefId] = useState('');

  const selectedDomainObj = PROJECT_DOMAINS.find((d) => d.id === selectedDomain);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateAndSetFile = (file: File | undefined | null) => {
    if (!file) return;
    setFileError('');

    const isPdfMime = file.type === 'application/pdf';
    const isPdfExt = file.name.toLowerCase().endsWith('.pdf');
    if (!isPdfMime && !isPdfExt) {
      const msg = 'Only PDF files (.pdf) are accepted for the HoD Forwarding Letter.';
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

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragging(false);
    const droppedFile = e.dataTransfer.files?.[0];
    validateAndSetFile(droppedFile);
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

    if (!hodFile) {
      setStatus('error');
      setFileError('Please upload the Forwarding letter signed by HoD in PDF format.');
      setErrorMessage('Forwarding letter signed by HoD (PDF) is required.');
      return;
    }

    setStatus('submitting');

    try {
      // 1. Upload HoD Forwarding Letter PDF to /api/uploads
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
      const hodLetterUrl: string = uploadResult.url || '';

      // 2. Submit structured application to /api/leads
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
        `Preferred Domain: ${selectedDomainObj ? selectedDomainObj.title : 'Not specified'}`,
        `Selected Topic: ${selectedTopic || 'To be proposed / discussed'}`,
        `HoD Forwarding Letter PDF: ${hodLetterUrl}`,
        `HoD Letter File Name: ${hodFile.name}`,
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
          source: 'ACADEMIC_PROJECT',
          message: structuredMessage,
        }),
      });

      if (!leadRes.ok) {
        if (leadRes.status === 413) {
          throw new Error('PDF payload exceeds Vercel 4.5 MB serverless limit (set BLOB_READ_WRITE_TOKEN on API or use a smaller PDF).');
        }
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
        programType: 'Academic Project',
        coverLetter: '',
      });
      setHodFile(null);
      if (fileInputRef.current) fileInputRef.current.value = '';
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
            07. Admission Form
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-bold text-[#1E242B] tracking-tight">
            Submit your{' '}
            <span className="text-[#C25E1A]">Academic Project</span> application.
          </h2>
          <p className="mt-3 text-[#57534E] text-base max-w-2xl mx-auto leading-relaxed">
            Complete your academic details, attach your HoD-signed forwarding letter in PDF format, and submit for supervisor review.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55 }}
          className="rounded-3xl bg-white border border-[#E8E0D0] p-6 sm:p-10 shadow-[0_20px_60px_rgba(30,36,43,0.06)]"
        >
          {/* Selected Domain / Topic Banner */}
          {(selectedDomainObj || selectedTopic) && (
            <div className="mb-7 p-4 rounded-2xl bg-[#FDFBF7] border border-[#E8E0D0] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-start gap-2.5">
                <Sparkles className="w-4 h-4 text-[#C25E1A] shrink-0 mt-0.5" />
                <div className="text-xs text-[#1E242B]">
                  {selectedDomainObj && (
                    <div>
                      <span className="font-bold text-[#8C7A65] uppercase tracking-wider">
                        Preferred Domain:{' '}
                      </span>
                      <span className="font-semibold">{selectedDomainObj.title}</span>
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
              {selectedTopic && (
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
                Thank you for applying to Algoguido Technologies. Our academic coordinator and project supervisor will review your proposal and HoD forwarding letter shortly.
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

              {/* Row 6: Forwarding letter signed by HoD (PDF Upload) */}
              <div className="flex flex-col gap-2">
                <label className="text-xs font-bold text-[#4B5563] tracking-wide uppercase">
                  Forwarding letter signed by HoD *{' '}
                  <span className="text-[#8C7A65] font-normal normal-case">(PDF only, max 10 MB)</span>
                </label>

                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".pdf,application/pdf"
                  onChange={(e) => validateAndSetFile(e.target.files?.[0])}
                  className="hidden"
                />

                {!hodFile ? (
                  <div
                    onDragOver={(e) => {
                      e.preventDefault();
                      setIsDragging(true);
                    }}
                    onDragLeave={() => setIsDragging(false)}
                    onDrop={handleDrop}
                    onClick={() => fileInputRef.current?.click()}
                    className={`cursor-pointer rounded-2xl border-2 border-dashed p-6 text-center transition-all ${
                      isDragging
                        ? 'border-[#C25E1A] bg-amber-50/50'
                        : 'border-[#D6C9B2] bg-[#FAFBFD] hover:border-[#C25E1A] hover:bg-[#FDFBF7]'
                    }`}
                  >
                    <Upload className="w-7 h-7 text-[#C25E1A] mx-auto mb-2" />
                    <p className="text-sm font-semibold text-[#1E242B]">
                      Click to upload or drag &amp; drop PDF
                    </p>
                    <p className="text-xs text-[#8C7A65] mt-1">
                      Official forwarding letter signed by Head of Department (.pdf)
                    </p>
                  </div>
                ) : (
                  <div className="flex items-center justify-between gap-3 rounded-2xl border border-[#E8E0D0] bg-[#FDFBF7] px-4 py-3.5">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 text-[#C25E1A] flex items-center justify-center shrink-0">
                        <FileText className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <p className="text-sm font-semibold text-[#1E242B] truncate">
                          {hodFile.name}
                        </p>
                        <p className="text-xs text-[#8C7A65]">
                          {(hodFile.size / 1024).toFixed(1)} KB • PDF Document
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setHodFile(null);
                        setFileError('');
                        if (fileInputRef.current) fileInputRef.current.value = '';
                      }}
                      className="p-1.5 rounded-lg text-[#57534E] hover:text-red-600 hover:bg-red-50 transition-colors"
                      title="Remove PDF"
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

              {/* Row 7: Cover Letter (optional) */}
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
