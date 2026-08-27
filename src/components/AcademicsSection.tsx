import React, { useState } from 'react';
import {
  GraduationCap,
  Sparkles,
  BookOpen,
  Calendar,
  Layers,
  CheckCircle2,
  Clock,
  ArrowRight,
  BrainCircuit,
  FileSpreadsheet
} from 'lucide-react';
import { academicWings } from '../data/schoolData';
import { useSchool } from '../context/SchoolContext';

export const AcademicsSection: React.FC = () => {
  const { config, setIsProspectusModalOpen, setIsAdmissionModalOpen } = useSchool();
  const [selectedWingId, setSelectedWingId] = useState<string>(academicWings[0].id);

  const selectedWing = academicWings.find((w) => w.id === selectedWingId) || academicWings[0];

  return (
    <section id="academics" className="py-20 lg:py-28 bg-slate-50 relative overflow-hidden font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 bg-rose-100 border border-rose-300 px-3 py-1 rounded-full text-xs font-bold text-rose-950 uppercase tracking-widest">
            <GraduationCap className="w-3.5 h-3.5 text-amber-600" />
            <span>Academic Architecture</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Curriculum & <span className="text-rose-900">Academic Wings</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-rose-900 via-amber-500 to-rose-900 mx-auto rounded-full" />
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            A progressive, CBSE-aligned academic journey structured to ignite intellectual inquiry, scientific temperament, and ethical reasoning from Kindergarten to Senior Secondary.
          </p>
        </div>

        {/* Wing Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 mb-12">
          {academicWings.map((wing) => {
            const isSelected = wing.id === selectedWingId;
            return (
              <button
                key={wing.id}
                onClick={() => setSelectedWingId(wing.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-rose-950 text-amber-300 shadow-md shadow-rose-950/20 border border-amber-400/50 -translate-y-0.5'
                    : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 shadow-xs'
                }`}
              >
                <span>{wing.title.split('(')[0].trim()}</span>
                <span className="ml-2 text-[10px] opacity-75 font-normal">({wing.grades})</span>
              </button>
            );
          })}
        </div>

        {/* Active Wing Deep Showcase Card */}
        <div className="bg-white rounded-3xl border border-slate-200 shadow-xl overflow-hidden grid grid-cols-1 lg:grid-cols-12 gap-0 mb-16">
          {/* Wing Visual Banner */}
          <div className="lg:col-span-5 relative h-72 lg:h-auto min-h-[340px]">
            <img
              src={selectedWing.image}
              alt={selectedWing.title}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent" />
            <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
              <span className="bg-amber-500 text-slate-950 text-[10px] font-extrabold px-2.5 py-0.5 rounded-full uppercase tracking-wider">
                {selectedWing.ageGroup}
              </span>
              <h3 className="font-cinzel text-2xl font-bold text-white">
                {selectedWing.title}
              </h3>
              <p className="text-xs text-amber-200 font-medium">
                {selectedWing.subtitle}
              </p>
            </div>
          </div>

          {/* Wing Content Details */}
          <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10 space-y-6 flex flex-col justify-between">
            <div className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100">
                <div className="flex items-center gap-2">
                  <span className="font-cinzel font-bold text-lg text-rose-950">
                    Grade Level: {selectedWing.grades}
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-slate-500 bg-slate-100 px-3 py-1 rounded-full">
                  <Clock className="w-3.5 h-3.5 text-amber-600" />
                  <span>Timings: <strong>{selectedWing.timings}</strong></span>
                </div>
              </div>

              <p className="text-slate-700 text-sm sm:text-base leading-relaxed">
                {selectedWing.description}
              </p>

              {/* Two columns: Curriculum & Highlights */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                {/* Curriculum Focus */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-900 flex items-center gap-1.5">
                    <BookOpen className="w-3.5 h-3.5 text-rose-800" />
                    <span>Curriculum Focus</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {selectedWing.curriculumFocus.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Key Highlights */}
                <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100 space-y-2.5">
                  <h4 className="text-xs font-bold uppercase tracking-wider text-rose-900 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                    <span>Key Pedagogical Highlights</span>
                  </h4>
                  <ul className="space-y-1.5 text-xs text-slate-600">
                    {selectedWing.keyHighlights.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-amber-600 flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Bottom Actions */}
            <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
              <button
                onClick={() => setIsProspectusModalOpen(true)}
                className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-rose-900 hover:text-rose-700 cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4 text-amber-600" />
                <span>Download Detailed Syllabus & Booklist (PDF)</span>
              </button>

              <button
                onClick={() => setIsAdmissionModalOpen(true)}
                className="px-5 py-2.5 bg-rose-900 hover:bg-rose-950 text-white rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer"
              >
                Apply for {selectedWing.grades}
              </button>
            </div>
          </div>
        </div>

        {/* 3 Academic Pedagogy Pillars Banner */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-blue-100 text-blue-800 flex items-center justify-center flex-shrink-0">
              <BrainCircuit className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-playfair font-bold text-base text-slate-900 mb-1">
                NEP 2020 Experiential STEAM
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Activity-based learning connecting textbook concepts with real-world laboratory experiments and AI coding.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-amber-100 text-amber-800 flex items-center justify-center flex-shrink-0">
              <Layers className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-playfair font-bold text-base text-slate-900 mb-1">
                Remedial & Enrichment Care
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Targeted doubt clearing sessions for developing learners and Olympiad mentoring for high achievers.
              </p>
            </div>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex items-start gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-100 text-emerald-800 flex items-center justify-center flex-shrink-0">
              <Calendar className="w-6 h-6" />
            </div>
            <div>
              <h4 className="font-playfair font-bold text-base text-slate-900 mb-1">
                Structured Assessment System
              </h4>
              <p className="text-xs text-slate-600 leading-relaxed">
                Continuous formative assessments, periodic unit tests, and board simulated pre-board examinations.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
