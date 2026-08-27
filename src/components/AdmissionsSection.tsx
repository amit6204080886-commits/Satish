import React, { useState } from 'react';
import {
  GraduationCap,
  Sparkles,
  FileText,
  UserCheck,
  MailCheck,
  School,
  CheckCircle2,
  AlertCircle,
  Download,
  Send,
  Calendar,
  Clock,
  Printer
} from 'lucide-react';
import { admissionSteps, feeStructureOverview } from '../data/schoolData';
import { useSchool } from '../context/SchoolContext';
import { EnquiryFormState } from '../types';

const stepIcons: Record<string, React.ElementType> = {
  FileText,
  UserCheck,
  MailCheck,
  School
};

export const AdmissionsSection: React.FC = () => {
  const {
    config,
    setIsAdmissionModalOpen,
    setIsProspectusModalOpen,
    showToast
  } = useSchool();

  const [formData, setFormData] = useState<EnquiryFormState>({
    studentName: '',
    parentName: '',
    email: '',
    phone: '',
    grade: 'Kindergarten (Nursery/LKG/UKG)',
    academicYear: '2026–2027',
    currentSchool: '',
    city: '',
    message: ''
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionReceipt, setSubmissionReceipt] = useState<{
    referenceId: string;
    date: string;
    studentName: string;
    grade: string;
  } | null>(null);

  const [formErrors, setFormErrors] = useState<Partial<Record<keyof EnquiryFormState, string>>>({});

  const validate = () => {
    const errors: Partial<Record<keyof EnquiryFormState, string>> = {};
    if (!formData.studentName.trim()) errors.studentName = 'Student name is required';
    if (!formData.parentName.trim()) errors.parentName = 'Parent/Guardian name is required';
    if (!formData.phone.trim() || formData.phone.length < 10) errors.phone = 'Valid 10-digit mobile number is required';
    if (!formData.email.trim() || !formData.email.includes('@')) errors.email = 'Valid email address is required';
    if (!formData.city.trim()) errors.city = 'City/Location is required';

    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const refId = `SHS-ENQ-2026-${Math.floor(10000 + Math.random() * 90000)}`;
      setSubmissionReceipt({
        referenceId: refId,
        date: new Date().toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }),
        studentName: formData.studentName,
        grade: formData.grade
      });
      showToast(`Enquiry registered successfully! Reference ID: ${refId}`);
    }, 900);
  };

  return (
    <section id="admissions" className="py-20 lg:py-28 bg-white relative overflow-hidden font-sans border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 bg-rose-100 border border-rose-300 px-3.5 py-1 rounded-full text-xs font-bold text-rose-950 uppercase tracking-widest">
            <GraduationCap className="w-3.5 h-3.5 text-rose-900" />
            <span>Admissions Portal 2026–27</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Begin Your Child’s <span className="text-rose-900">Journey</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-rose-900 via-amber-500 to-rose-900 mx-auto rounded-full" />
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            We welcome aspiring scholars from Nursery to Grade XI. Our transparent admission procedure ensures equal opportunity for all applicants.
          </p>
        </div>

        {/* 4 Steps Roadmap */}
        <div className="mb-20">
          <div className="text-center mb-10">
            <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-slate-900 mb-1">
              4-Step Transparent Admission Roadmap
            </h3>
            <p className="text-xs text-slate-500">
              Clear, step-by-step guidance from initial query to final campus induction
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {admissionSteps.map((step) => {
              const IconComp = stepIcons[step.icon] || FileText;
              return (
                <div
                  key={step.step}
                  className="bg-slate-50 rounded-3xl p-6 border border-slate-200 hover:border-amber-400/80 shadow-xs hover:shadow-lg transition-all flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-rose-950 text-amber-300 flex items-center justify-center font-bold shadow-md">
                        <IconComp className="w-6 h-6" />
                      </div>
                      <span className="font-cinzel font-extrabold text-3xl text-slate-300">
                        0{step.step}
                      </span>
                    </div>

                    <div>
                      <h4 className="font-playfair text-base font-bold text-slate-900 mb-1">
                        {step.title}
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        {step.description}
                      </p>
                    </div>

                    <div className="space-y-1.5 pt-2 border-t border-slate-200 text-xs text-slate-600">
                      <div className="font-semibold text-rose-900 text-[11px] uppercase tracking-wider">
                        Key Checklist:
                      </div>
                      {step.documentsNeeded.slice(0, 2).map((doc, i) => (
                        <div key={i} className="flex items-center gap-1.5 text-[11px]">
                          <CheckCircle2 className="w-3 h-3 text-emerald-600 flex-shrink-0" />
                          <span className="truncate">{doc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* 2-Column: Left Fee Overview & Right Admission Enquiry Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          {/* Left Column: Fee Guidance & Prospectus Download */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-slate-900 text-white rounded-3xl p-6 sm:p-8 border border-slate-800 shadow-xl space-y-5">
              <div className="space-y-2">
                <span className="text-[11px] font-mono text-amber-400 font-bold uppercase tracking-widest">
                  Transparent Schedule
                </span>
                <h3 className="font-cinzel text-2xl font-bold text-white">
                  Fee Structure (Session 2026–27)
                </h3>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Sacred Heart School maintains an affordable, non-capitation fee structure strictly in compliance with CBSE & State Educational regulatory authorities.
                </p>
              </div>

              {/* Fee Breakdown Table Preview */}
              <div className="space-y-3 pt-2">
                {feeStructureOverview.map((item, idx) => (
                  <div
                    key={idx}
                    className="p-3 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-between text-xs"
                  >
                    <div>
                      <div className="font-semibold text-white">{item.gradeGroup}</div>
                      <div className="text-[11px] text-slate-400">Quarterly Tuition: {item.quarterlyTuition}</div>
                    </div>
                    <div className="text-right">
                      <span className="text-[10px] text-amber-400 font-bold uppercase">Adm. Fee</span>
                      <div className="font-mono font-bold text-amber-300">{item.admissionFee}</div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="pt-3 border-t border-slate-800 flex flex-col gap-3">
                <button
                  onClick={() => setIsProspectusModalOpen(true)}
                  className="w-full py-3 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 rounded-xl font-bold text-xs shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Download className="w-4 h-4 text-slate-950" />
                  <span>Download Complete Fee Policy (PDF)</span>
                </button>
                <div className="text-center text-[11px] text-slate-400">
                  * Note: Sibling discounts and merit scholarships available on application.
                </div>
              </div>
            </div>

            {/* Helpline Callout */}
            <div className="bg-rose-50 p-6 rounded-3xl border border-rose-200 flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-900 text-white flex items-center justify-center flex-shrink-0 shadow-sm">
                <GraduationCap className="w-6 h-6 text-amber-300" />
              </div>
              <div>
                <h4 className="font-playfair font-bold text-base text-rose-950">
                  Admission Helpdesk
                </h4>
                <p className="text-xs text-rose-900/80">
                  Call our admissions counselor at <strong>{config.primaryPhone}</strong> or email <strong>{config.admissionsEmail}</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Admission Enquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 lg:p-10 border border-slate-200 shadow-xl relative">
            {submissionReceipt ? (
              /* Success Confirmation Receipt Box */
              <div className="space-y-6 text-center py-6 animate-fade-in">
                <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-2">
                  <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full uppercase">
                    Enquiry Registered Successfully
                  </span>
                  <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-slate-900">
                    Thank You, {submissionReceipt.studentName}!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                    Your admission enquiry for <strong>{submissionReceipt.grade}</strong> (Academic Session 2026–27) has been received by our Admissions Cell.
                  </p>
                </div>

                {/* Printable Reference Card */}
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5 max-w-md mx-auto text-left text-xs space-y-2 text-slate-700">
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <span className="font-semibold text-slate-500">Reference Token:</span>
                    <strong className="font-mono text-rose-900 font-bold">{submissionReceipt.referenceId}</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <span className="font-semibold text-slate-500">Student Name:</span>
                    <strong className="text-slate-900">{submissionReceipt.studentName}</strong>
                  </div>
                  <div className="flex justify-between border-b border-slate-200 pb-2">
                    <span className="font-semibold text-slate-500">Grade Applied:</span>
                    <strong className="text-slate-900">{submissionReceipt.grade}</strong>
                  </div>
                  <div className="flex justify-between">
                    <span className="font-semibold text-slate-500">Submission Date:</span>
                    <strong className="text-slate-900">{submissionReceipt.date}</strong>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => window.print()}
                    className="inline-flex items-center gap-2 px-4 py-2.5 bg-slate-800 text-white rounded-xl text-xs font-bold hover:bg-slate-900 transition-colors"
                  >
                    <Printer className="w-4 h-4 text-amber-400" />
                    <span>Print Confirmation</span>
                  </button>
                  <button
                    onClick={() => {
                      setSubmissionReceipt(null);
                      setFormData({
                        studentName: '',
                        parentName: '',
                        email: '',
                        phone: '',
                        grade: 'Kindergarten (Nursery/LKG/UKG)',
                        academicYear: '2026–2027',
                        currentSchool: '',
                        city: '',
                        message: ''
                      });
                    }}
                    className="px-4 py-2.5 bg-rose-900 text-white rounded-xl text-xs font-bold hover:bg-rose-950 transition-colors"
                  >
                    Submit Another Enquiry
                  </button>
                </div>
              </div>
            ) : (
              /* Actual Interactive Form */
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="border-b border-slate-100 pb-4 mb-2">
                  <h3 className="font-cinzel text-xl sm:text-2xl font-bold text-slate-900">
                    Online Admission Enquiry Form (2026–27)
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Fill in the details below to receive the admission packet and schedule a campus interaction.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Student Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">
                      Student Full Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Master Aarav Sharma"
                      value={formData.studentName}
                      onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                      className={`w-full px-3.5 py-2.5 text-xs bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30 ${
                        formErrors.studentName ? 'border-rose-500 bg-rose-50/50' : 'border-slate-300'
                      }`}
                    />
                    {formErrors.studentName && (
                      <span className="text-[11px] text-rose-600">{formErrors.studentName}</span>
                    )}
                  </div>

                  {/* Parent Name */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">
                      Parent / Guardian Name <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Dr. Rajesh Sharma"
                      value={formData.parentName}
                      onChange={(e) => setFormData({ ...formData, parentName: e.target.value })}
                      className={`w-full px-3.5 py-2.5 text-xs bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30 ${
                        formErrors.parentName ? 'border-rose-500 bg-rose-50/50' : 'border-slate-300'
                      }`}
                    />
                    {formErrors.parentName && (
                      <span className="text-[11px] text-rose-600">{formErrors.parentName}</span>
                    )}
                  </div>

                  {/* Contact Mobile */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">
                      Mobile Number <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="tel"
                      placeholder="+91 98765 43210"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full px-3.5 py-2.5 text-xs bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30 ${
                        formErrors.phone ? 'border-rose-500 bg-rose-50/50' : 'border-slate-300'
                      }`}
                    />
                    {formErrors.phone && (
                      <span className="text-[11px] text-rose-600">{formErrors.phone}</span>
                    )}
                  </div>

                  {/* Email */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">
                      Email Address <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="email"
                      placeholder="parent@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-3.5 py-2.5 text-xs bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30 ${
                        formErrors.email ? 'border-rose-500 bg-rose-50/50' : 'border-slate-300'
                      }`}
                    />
                    {formErrors.email && (
                      <span className="text-[11px] text-rose-600">{formErrors.email}</span>
                    )}
                  </div>

                  {/* Grade Applying */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">
                      Grade / Class Applying For <span className="text-rose-600">*</span>
                    </label>
                    <select
                      value={formData.grade}
                      onChange={(e) => setFormData({ ...formData, grade: e.target.value })}
                      className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30 text-slate-800 font-medium"
                    >
                      <option value="Pre-Nursery">Pre-Nursery (Playgroup)</option>
                      <option value="Nursery">Nursery</option>
                      <option value="LKG & UKG">Kindergarten (LKG & UKG)</option>
                      <option value="Grade I to V">Primary Wing (Grades I to V)</option>
                      <option value="Grade VI to VIII">Middle School (Grades VI to VIII)</option>
                      <option value="Grade IX">Secondary (Grade IX)</option>
                      <option value="Grade XI - Science">Senior Secondary (Grade XI - Science)</option>
                      <option value="Grade XI - Commerce">Senior Secondary (Grade XI - Commerce)</option>
                      <option value="Grade XI - Humanities">Senior Secondary (Grade XI - Humanities)</option>
                    </select>
                  </div>

                  {/* City */}
                  <div className="space-y-1">
                    <label className="text-xs font-semibold text-slate-700">
                      Current City / District <span className="text-rose-600">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder={`e.g. ${config.city}`}
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className={`w-full px-3.5 py-2.5 text-xs bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30 ${
                        formErrors.city ? 'border-rose-500 bg-rose-50/50' : 'border-slate-300'
                      }`}
                    />
                    {formErrors.city && (
                      <span className="text-[11px] text-rose-600">{formErrors.city}</span>
                    )}
                  </div>
                </div>

                {/* Additional Queries */}
                <div className="space-y-1 pt-1">
                  <label className="text-xs font-semibold text-slate-700">
                    Additional Queries / Transport Route Requirement (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="Provide any specific query regarding curriculum, transport route, or previous schooling..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30 text-slate-800"
                  />
                </div>

                {/* Submit Action */}
                <div className="pt-3">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-gradient-to-r from-rose-900 via-rose-800 to-rose-950 hover:from-rose-800 hover:to-rose-900 text-white font-bold text-sm rounded-xl shadow-lg shadow-rose-950/20 transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-75"
                  >
                    {isSubmitting ? (
                      <span className="flex items-center gap-2">
                        <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                        <span>Registering Enquiry...</span>
                      </span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <Send className="w-4 h-4 text-amber-300" />
                        <span>Submit Admission Enquiry</span>
                      </span>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};
