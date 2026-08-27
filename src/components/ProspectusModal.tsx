import React from 'react';
import { X, BookOpen, Download, CheckCircle2, Award, Sparkles, Printer } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { CrestLogo } from './CrestLogo';

export const ProspectusModal: React.FC = () => {
  const { config, isProspectusModalOpen, setIsProspectusModalOpen, setIsAdmissionModalOpen, showToast } = useSchool();

  if (!isProspectusModalOpen) return null;

  const handleDownload = () => {
    showToast('Downloading Sacred Heart School Prospectus (Session 2026–27)...');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in font-sans">
      <div className="bg-white rounded-3xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 overflow-hidden relative flex flex-col">
        {/* Top Header */}
        <div className="bg-gradient-to-r from-rose-950 via-slate-950 to-rose-950 text-white p-6 relative">
          <button
            onClick={() => setIsProspectusModalOpen(false)}
            className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
              <BookOpen className="w-6 h-6" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest">
                Official Information Brochure
              </span>
              <h2 className="font-cinzel text-xl sm:text-2xl font-bold text-white">
                School Prospectus & Information Handbook
              </h2>
              <p className="text-xs text-slate-300">
                Academic Session {config.currentAcademicSession} • Pre-Nursery to Grade XII
              </p>
            </div>
          </div>
        </div>

        {/* Prospectus Content */}
        <div className="p-6 sm:p-8 space-y-6 text-slate-700">
          {/* Institutional Overview */}
          <div className="space-y-2">
            <h3 className="font-cinzel font-bold text-base text-rose-950 uppercase tracking-wider">
              1. Institutional Identity & Ethos
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
              Established in {config.establishedYear}, {config.name} stands as an emblem of academic distinction, holistic character cultivation, and moral values. Affiliated with the Central Board of Secondary Education (CBSE), New Delhi, we provide progressive schooling anchored in tradition and futuristic STEM pedagogies.
            </p>
          </div>

          {/* Key Highlights Grid */}
          <div className="space-y-2">
            <h3 className="font-cinzel font-bold text-base text-rose-950 uppercase tracking-wider">
              2. Pillars of Excellence
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <strong className="text-slate-900 block mb-1">Academic Leadership</strong>
                <span>CBSE aligned NEP-2020 experiential curriculum, smart interactive boards in 100% classrooms, and 18:1 student-to-teacher ratio.</span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <strong className="text-slate-900 block mb-1">STEM & AI Innovation</strong>
                <span>Atal Tinkering style robotics hub, automated chemistry/physics/biology labs, and computer programming from Grade III.</span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <strong className="text-slate-900 block mb-1">Athletic Infrastructure</strong>
                <span>Full-sized football pitch, synthetic basketball & badminton courts, 200m athletic track, and specialized sports coaching.</span>
              </div>
              <div className="bg-slate-50 p-3.5 rounded-xl border border-slate-200">
                <strong className="text-slate-900 block mb-1">Character & House System</strong>
                <span>4 historic houses, student leadership council, zero-tolerance POCSO safety framework, and active social outreach.</span>
              </div>
            </div>
          </div>

          {/* Admission Guidelines Summary */}
          <div className="space-y-2">
            <h3 className="font-cinzel font-bold text-base text-rose-950 uppercase tracking-wider">
              3. Admission & Eligibility Schedule
            </h3>
            <div className="bg-amber-50/70 border border-amber-200/80 rounded-2xl p-4 text-xs text-slate-700 space-y-2">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span><strong>Pre-Nursery / Nursery:</strong> Minimum age 3 years as of 31st March 2026.</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span><strong>Grades I to IX:</strong> Based on previous academic records and friendly student-parent interaction.</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0" />
                <span><strong>Grade XI:</strong> Admissions open across Science, Commerce & Humanities streams post Class X board results.</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Actions */}
        <div className="bg-slate-50 p-4 sm:px-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={handleDownload}
            className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 cursor-pointer"
          >
            <Download className="w-4 h-4 text-amber-400" />
            <span>Download Official PDF (12.4 MB)</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                setIsProspectusModalOpen(false);
                setIsAdmissionModalOpen(true);
              }}
              className="px-5 py-2 bg-rose-900 hover:bg-rose-950 text-white rounded-xl text-xs font-bold cursor-pointer"
            >
              Apply for Admission Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
