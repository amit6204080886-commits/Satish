import React, { useState } from 'react';
import {
  X,
  GraduationCap,
  Sparkles,
  ChevronRight,
  ChevronLeft,
  CheckCircle2,
  AlertCircle,
  FileText,
  User,
  Users,
  BookOpen,
  Send,
  Printer,
  ShieldCheck
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export const OnlineAdmissionModal: React.FC = () => {
  const { config, isAdmissionModalOpen, setIsAdmissionModalOpen, showToast } = useSchool();
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedToken, setSubmittedToken] = useState<string | null>(null);

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Student Details
    studentName: '',
    dob: '',
    gender: 'Male',
    bloodGroup: 'B+',
    aadhaarNumber: '',
    category: 'General',

    // Step 2: Parent Details
    fatherName: '',
    fatherOccupation: '',
    motherName: '',
    motherOccupation: '',
    parentPhone: '',
    parentEmail: '',
    residentialAddress: '',

    // Step 3: Academic Details
    gradeApplying: 'Grade I',
    streamApplying: 'Science',
    previousSchool: '',
    lastClassPercentage: '',
    transportRequired: 'Yes',

    // Step 4: Declaration
    termsAccepted: false,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  if (!isAdmissionModalOpen) return null;

  const validateStep = (step: number) => {
    const errs: Record<string, string> = {};
    if (step === 1) {
      if (!formData.studentName.trim()) errs.studentName = 'Student name is required';
      if (!formData.dob) errs.dob = 'Date of birth is required';
    } else if (step === 2) {
      if (!formData.fatherName.trim() && !formData.motherName.trim()) {
        errs.fatherName = 'At least one parent name is required';
      }
      if (!formData.parentPhone.trim() || formData.parentPhone.length < 10) {
        errs.parentPhone = 'Valid 10-digit mobile number required';
      }
      if (!formData.parentEmail.trim() || !formData.parentEmail.includes('@')) {
        errs.parentEmail = 'Valid email address required';
      }
      if (!formData.residentialAddress.trim()) {
        errs.residentialAddress = 'Residential address is required';
      }
    } else if (step === 3) {
      if (!formData.gradeApplying) errs.gradeApplying = 'Please select a grade';
    } else if (step === 4) {
      if (!formData.termsAccepted) {
        errs.termsAccepted = 'You must accept the admission declaration';
      }
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep((prev) => prev + 1);
    }
  };

  const handlePrev = () => {
    setCurrentStep((prev) => Math.max(1, prev - 1));
  };

  const handleFinalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validateStep(4)) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      const token = `SHS-APP-2026-${Math.floor(100000 + Math.random() * 900000)}`;
      setSubmittedToken(token);
      showToast(`Admission Application Submitted! Application No: ${token}`);
    }, 1000);
  };

  const closeModal = () => {
    setIsAdmissionModalOpen(false);
    setCurrentStep(1);
    setSubmittedToken(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in font-sans">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[92vh] overflow-y-auto shadow-2xl border border-slate-200 overflow-hidden relative">
        {/* Modal Top Header */}
        <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-rose-950 text-white p-6 relative">
          <button
            onClick={closeModal}
            className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
              <GraduationCap className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest">
                Academic Session 2026–2027
              </span>
              <h2 className="font-cinzel text-xl sm:text-2xl font-bold text-white">
                Online Admission Application Portal
              </h2>
            </div>
          </div>

          {/* Stepper Progress Bar */}
          {!submittedToken && (
            <div className="grid grid-cols-4 gap-2 mt-6 pt-4 border-t border-slate-800 text-xs">
              {[
                { num: 1, label: 'Student' },
                { num: 2, label: 'Parents' },
                { num: 3, label: 'Academics' },
                { num: 4, label: 'Declaration' },
              ].map((s) => (
                <div
                  key={s.num}
                  className={`flex items-center gap-1.5 pb-1 border-b-2 transition-all ${
                    currentStep === s.num
                      ? 'border-amber-400 text-amber-300 font-bold'
                      : currentStep > s.num
                      ? 'border-emerald-400 text-emerald-400'
                      : 'border-slate-700 text-slate-500'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold ${
                      currentStep === s.num
                        ? 'bg-amber-400 text-slate-950'
                        : currentStep > s.num
                        ? 'bg-emerald-500 text-white'
                        : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {currentStep > s.num ? '✓' : s.num}
                  </span>
                  <span className="truncate">{s.label}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Modal Body */}
        <div className="p-6 sm:p-8">
          {submittedToken ? (
            /* Success State */
            <div className="text-center py-6 space-y-6">
              <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-12 h-12" />
              </div>
              <div className="space-y-2">
                <span className="text-xs font-mono font-bold text-emerald-700 bg-emerald-50 px-3 py-1 rounded-full uppercase">
                  Application Submitted Successfully
                </span>
                <h3 className="font-cinzel text-2xl sm:text-3xl font-bold text-slate-900">
                  Registration Complete!
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 max-w-md mx-auto">
                  Your admission form for <strong>{formData.studentName}</strong> (Applying for {formData.gradeApplying}) has been recorded under Application Token:
                </p>
              </div>

              <div className="bg-slate-50 border-2 border-dashed border-amber-400 rounded-2xl p-6 max-w-md mx-auto text-center space-y-2">
                <div className="text-xs font-mono text-slate-500 uppercase font-semibold">
                  Official Application Reference Number
                </div>
                <div className="font-mono text-2xl sm:text-3xl font-black text-rose-950 tracking-wider">
                  {submittedToken}
                </div>
                <p className="text-[11px] text-slate-500">
                  Please preserve this token number for tracking admission status & fee voucher generation.
                </p>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                <button
                  onClick={() => window.print()}
                  className="px-5 py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl flex items-center gap-2"
                >
                  <Printer className="w-4 h-4 text-amber-400" />
                  <span>Print Application Slip</span>
                </button>
                <button
                  onClick={closeModal}
                  className="px-5 py-2.5 bg-rose-900 hover:bg-rose-950 text-white text-xs font-bold rounded-xl"
                >
                  Close & Return to Website
                </button>
              </div>
            </div>
          ) : (
            /* Multi-Step Form */
            <form onSubmit={handleFinalSubmit} className="space-y-6">
              {/* STEP 1: Student Information */}
              {currentStep === 1 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                    <User className="w-4 h-4 text-rose-900" />
                    <h3 className="font-playfair text-lg font-bold text-slate-900">
                      Step 1: Student Identity Details
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-xs font-semibold text-slate-700">
                        Student Full Name (as per Birth Certificate) <span className="text-rose-600">*</span>
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Master Reyansh Verma"
                        value={formData.studentName}
                        onChange={(e) => setFormData({ ...formData, studentName: e.target.value })}
                        className={`w-full px-3.5 py-2.5 text-xs bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30 ${
                          errors.studentName ? 'border-rose-500 bg-rose-50/50' : 'border-slate-300'
                        }`}
                      />
                      {errors.studentName && (
                        <span className="text-[11px] text-rose-600">{errors.studentName}</span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">
                        Date of Birth <span className="text-rose-600">*</span>
                      </label>
                      <input
                        type="date"
                        value={formData.dob}
                        onChange={(e) => setFormData({ ...formData, dob: e.target.value })}
                        className={`w-full px-3.5 py-2.5 text-xs bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30 ${
                          errors.dob ? 'border-rose-500 bg-rose-50/50' : 'border-slate-300'
                        }`}
                      />
                      {errors.dob && <span className="text-[11px] text-rose-600">{errors.dob}</span>}
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">Gender</label>
                      <select
                        value={formData.gender}
                        onChange={(e) => setFormData({ ...formData, gender: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30"
                      >
                        <option value="Male">Male</option>
                        <option value="Female">Female</option>
                        <option value="Other">Other</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">Blood Group</label>
                      <select
                        value={formData.bloodGroup}
                        onChange={(e) => setFormData({ ...formData, bloodGroup: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30"
                      >
                        <option value="A+">A+</option>
                        <option value="A-">A-</option>
                        <option value="B+">B+</option>
                        <option value="B-">B-</option>
                        <option value="O+">O+</option>
                        <option value="O-">O-</option>
                        <option value="AB+">AB+</option>
                        <option value="AB-">AB-</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">Category / Reservation</label>
                      <select
                        value={formData.category}
                        onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30"
                      >
                        <option value="General">General</option>
                        <option value="OBC">OBC</option>
                        <option value="SC">SC</option>
                        <option value="ST">ST</option>
                        <option value="EWS">EWS</option>
                      </select>
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 2: Parents Information */}
              {currentStep === 2 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                    <Users className="w-4 h-4 text-rose-900" />
                    <h3 className="font-playfair text-lg font-bold text-slate-900">
                      Step 2: Parent & Guardian Details
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">
                        Father’s Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Mr. Sanjay Verma"
                        value={formData.fatherName}
                        onChange={(e) => setFormData({ ...formData, fatherName: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">
                        Father’s Occupation
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Government Officer / Business"
                        value={formData.fatherOccupation}
                        onChange={(e) => setFormData({ ...formData, fatherOccupation: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">
                        Mother’s Full Name
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Mrs. Priya Verma"
                        value={formData.motherName}
                        onChange={(e) => setFormData({ ...formData, motherName: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">
                        Mother’s Occupation
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. Doctor / Educator / Homemaker"
                        value={formData.motherOccupation}
                        onChange={(e) => setFormData({ ...formData, motherOccupation: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30"
                      />
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">
                        Primary Mobile Number <span className="text-rose-600">*</span>
                      </label>
                      <input
                        type="tel"
                        placeholder="+91 98765 43210"
                        value={formData.parentPhone}
                        onChange={(e) => setFormData({ ...formData, parentPhone: e.target.value })}
                        className={`w-full px-3.5 py-2.5 text-xs bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30 ${
                          errors.parentPhone ? 'border-rose-500 bg-rose-50/50' : 'border-slate-300'
                        }`}
                      />
                      {errors.parentPhone && (
                        <span className="text-[11px] text-rose-600">{errors.parentPhone}</span>
                      )}
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">
                        Email Address for Official Dispatches <span className="text-rose-600">*</span>
                      </label>
                      <input
                        type="email"
                        placeholder="parent@example.com"
                        value={formData.parentEmail}
                        onChange={(e) => setFormData({ ...formData, parentEmail: e.target.value })}
                        className={`w-full px-3.5 py-2.5 text-xs bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30 ${
                          errors.parentEmail ? 'border-rose-500 bg-rose-50/50' : 'border-slate-300'
                        }`}
                      />
                      {errors.parentEmail && (
                        <span className="text-[11px] text-rose-600">{errors.parentEmail}</span>
                      )}
                    </div>

                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-xs font-semibold text-slate-700">
                        Full Residential Address <span className="text-rose-600">*</span>
                      </label>
                      <textarea
                        rows={2}
                        placeholder="House/Plot No., Street, City, State, Pin Code..."
                        value={formData.residentialAddress}
                        onChange={(e) => setFormData({ ...formData, residentialAddress: e.target.value })}
                        className={`w-full px-3.5 py-2.5 text-xs bg-slate-50 border rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30 ${
                          errors.residentialAddress ? 'border-rose-500 bg-rose-50/50' : 'border-slate-300'
                        }`}
                      />
                      {errors.residentialAddress && (
                        <span className="text-[11px] text-rose-600">{errors.residentialAddress}</span>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 3: Academic History */}
              {currentStep === 3 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                    <BookOpen className="w-4 h-4 text-rose-900" />
                    <h3 className="font-playfair text-lg font-bold text-slate-900">
                      Step 3: Grade Applied & Previous Schooling
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">
                        Grade / Class Applied For <span className="text-rose-600">*</span>
                      </label>
                      <select
                        value={formData.gradeApplying}
                        onChange={(e) => setFormData({ ...formData, gradeApplying: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30 font-semibold text-slate-800"
                      >
                        <option value="Pre-Nursery">Pre-Nursery (Playgroup)</option>
                        <option value="Nursery">Nursery</option>
                        <option value="LKG">LKG</option>
                        <option value="UKG">UKG</option>
                        <option value="Grade I">Grade I</option>
                        <option value="Grade II">Grade II</option>
                        <option value="Grade III">Grade III</option>
                        <option value="Grade IV">Grade IV</option>
                        <option value="Grade V">Grade V</option>
                        <option value="Grade VI">Grade VI</option>
                        <option value="Grade VII">Grade VII</option>
                        <option value="Grade VIII">Grade VIII</option>
                        <option value="Grade IX">Grade IX</option>
                        <option value="Grade XI - Science">Grade XI - Science Stream</option>
                        <option value="Grade XI - Commerce">Grade XI - Commerce Stream</option>
                        <option value="Grade XI - Humanities">Grade XI - Humanities Stream</option>
                      </select>
                    </div>

                    <div className="space-y-1">
                      <label className="text-xs font-semibold text-slate-700">
                        School Transport Bus Facility Needed?
                      </label>
                      <select
                        value={formData.transportRequired}
                        onChange={(e) => setFormData({ ...formData, transportRequired: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30"
                      >
                        <option value="Yes">Yes (GPS Tracked Bus Required)</option>
                        <option value="No">No (Self Conveyance)</option>
                      </select>
                    </div>

                    <div className="space-y-1 sm:col-span-2">
                      <label className="text-xs font-semibold text-slate-700">
                        Previous School Attended (if any)
                      </label>
                      <input
                        type="text"
                        placeholder="e.g. St. Xavier’s / DPS / Montessori School"
                        value={formData.previousSchool}
                        onChange={(e) => setFormData({ ...formData, previousSchool: e.target.value })}
                        className="w-full px-3.5 py-2.5 text-xs bg-slate-50 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-900/30"
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* STEP 4: Documents & Declaration */}
              {currentStep === 4 && (
                <div className="space-y-4 animate-fade-in">
                  <div className="flex items-center gap-2 pb-2 border-b border-slate-100">
                    <ShieldCheck className="w-4 h-4 text-rose-900" />
                    <h3 className="font-playfair text-lg font-bold text-slate-900">
                      Step 4: Checklist & Parent Declaration
                    </h3>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 text-xs text-slate-700 space-y-2">
                    <div className="font-bold text-rose-950 uppercase tracking-wider text-[11px]">
                      Documents Required during Final Campus Verification:
                    </div>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-600">
                      <li className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Birth Certificate (Municipal/Govt. issued)</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Transfer Certificate (TC) original copy</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Passport Size Photos (4 copies of student)</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Aadhar Card copy (Student & Parents)</span>
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2 pt-2">
                    <label className="flex items-start gap-2.5 cursor-pointer text-xs text-slate-700">
                      <input
                        type="checkbox"
                        checked={formData.termsAccepted}
                        onChange={(e) => setFormData({ ...formData, termsAccepted: e.target.checked })}
                        className="mt-0.5 rounded border-slate-300 text-rose-900 focus:ring-rose-900"
                      />
                      <span>
                        I hereby declare that all the information provided above is authentic and correct to the best of my knowledge. I agree to abide by the rules, code of conduct, and fee regulations of Sacred Heart School.
                      </span>
                    </label>
                    {errors.termsAccepted && (
                      <span className="text-[11px] text-rose-600 block">{errors.termsAccepted}</span>
                    )}
                  </div>
                </div>
              )}

              {/* Navigation Controls */}
              <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
                {currentStep > 1 ? (
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="px-4 py-2 text-xs font-bold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-xl flex items-center gap-1 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Previous</span>
                  </button>
                ) : (
                  <div />
                )}

                {currentStep < 4 ? (
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-6 py-2.5 bg-rose-900 hover:bg-rose-950 text-white text-xs font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-md"
                  >
                    <span>Continue to Step {currentStep + 1}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="px-6 py-2.5 bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-slate-950 text-xs font-extrabold rounded-xl flex items-center gap-2 cursor-pointer shadow-lg shadow-amber-500/30 disabled:opacity-70"
                  >
                    {isSubmitting ? (
                      <span>Transmitting Application...</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4 text-slate-950" />
                        <span>Submit Final Application</span>
                      </>
                    )}
                  </button>
                )}
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
