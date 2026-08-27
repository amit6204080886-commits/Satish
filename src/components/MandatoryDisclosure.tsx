import React, { useState } from 'react';
import {
  FileCheck,
  Building,
  Users,
  Landmark,
  FileText,
  ExternalLink,
  Download,
  ShieldCheck,
  Sparkles,
  Search,
  CheckCircle2,
  Printer
} from 'lucide-react';
import { mandatoryDisclosureData } from '../data/schoolData';
import { useSchool } from '../context/SchoolContext';

export const MandatoryDisclosure: React.FC = () => {
  const { config, setActiveDocCode } = useSchool();
  const [activeSectionId, setActiveSectionId] = useState<string>(mandatoryDisclosureData[0].id);

  const activeSection =
    mandatoryDisclosureData.find((s) => s.id === activeSectionId) || mandatoryDisclosureData[0];

  const handlePrint = () => {
    window.print();
  };

  return (
    <section id="disclosure" className="py-20 lg:py-28 bg-slate-900 text-white relative overflow-hidden font-sans border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 bg-emerald-950/80 border border-emerald-500/50 px-3.5 py-1 rounded-full text-xs font-bold text-emerald-300 uppercase tracking-widest">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>CBSE Regulatory Compliance</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Mandatory Public <span className="text-amber-400">Disclosure</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-rose-700 via-amber-400 to-rose-700 mx-auto rounded-full" />
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            In compliance with Appendix-IX of CBSE Affiliation Bye-Laws, the complete statutory documentation, safety clearances, and infrastructural disclosures are made transparently available.
          </p>
        </div>

        {/* Top Regulatory Info Strip */}
        <div className="bg-slate-950/90 rounded-2xl p-5 border border-slate-800 shadow-lg mb-10 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-4 text-xs">
            <div className="bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300">
              Board: <strong className="text-white">{config.board}</strong>
            </div>
            <div className="bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300">
              Affiliation No: <strong className="text-amber-400">{config.affiliationNo}</strong>
            </div>
            <div className="bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-700 text-slate-300">
              School Code: <strong className="text-amber-400">{config.schoolCode}</strong>
            </div>
          </div>

          <button
            onClick={handlePrint}
            className="inline-flex items-center gap-1.5 text-xs font-semibold bg-rose-950 hover:bg-rose-900 text-amber-300 px-4 py-2 rounded-lg border border-rose-800 transition-colors cursor-pointer"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Compliance Table</span>
          </button>
        </div>

        {/* Section Navigation Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {mandatoryDisclosureData.map((sec) => {
            const isSelected = sec.id === activeSectionId;
            return (
              <button
                key={sec.id}
                onClick={() => setActiveSectionId(sec.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-xl font-bold text-xs sm:text-sm transition-all cursor-pointer ${
                  isSelected
                    ? 'bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 shadow-md font-extrabold'
                    : 'bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700'
                }`}
              >
                {sec.title}
              </button>
            );
          })}
        </div>

        {/* Disclosure Data Table Card */}
        <div className="bg-slate-950 rounded-3xl border border-slate-800 shadow-2xl overflow-hidden">
          <div className="p-5 sm:p-6 bg-slate-900 border-b border-slate-800 flex items-center justify-between">
            <h3 className="font-cinzel text-lg sm:text-xl font-bold text-amber-300">
              {activeSection.title}
            </h3>
            <span className="text-xs text-slate-400 font-mono">
              Updated for Session {config.currentAcademicSession}
            </span>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs sm:text-sm text-slate-300">
              <thead className="bg-slate-900/60 uppercase text-[11px] font-bold text-slate-400 tracking-wider border-b border-slate-800">
                <tr>
                  <th scope="col" className="px-6 py-3.5 w-16 text-center">S.No.</th>
                  <th scope="col" className="px-6 py-3.5">Information / Statutory Document Title</th>
                  <th scope="col" className="px-6 py-3.5 text-right">Details / Verified Document Link</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800/80 font-sans">
                {activeSection.entries.map((entry) => (
                  <tr
                    key={entry.sNo}
                    className="hover:bg-slate-900/40 transition-colors"
                  >
                    <td className="px-6 py-4 text-center font-mono font-bold text-slate-400">
                      {entry.sNo}
                    </td>
                    <td className="px-6 py-4 font-medium text-slate-200">
                      {entry.title}
                    </td>
                    <td className="px-6 py-4 text-right">
                      {entry.isDocLink ? (
                        <button
                          onClick={() => setActiveDocCode(entry.docCode || 'CBSE-AFF-2026')}
                          className="inline-flex items-center gap-1.5 bg-rose-950/80 hover:bg-rose-900 text-amber-300 px-3 py-1.5 rounded-lg text-xs font-semibold border border-rose-800 transition-colors cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5 text-amber-400" />
                          <span>View Certificate (PDF)</span>
                          <ExternalLink className="w-3 h-3 text-slate-400" />
                        </button>
                      ) : (
                        <span className="font-semibold text-slate-300">
                          {entry.details}
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
};
