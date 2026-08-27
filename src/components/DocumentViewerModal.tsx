import React from 'react';
import { X, FileText, Download, Printer, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

const certificateMap: Record<
  string,
  {
    title: string;
    authority: string;
    validity: string;
    docNumber: string;
    summary: string;
  }
> = {
  'CBSE-AFF-2026': {
    title: 'Grant Letter of Affiliation Extension (CBSE)',
    authority: 'Central Board of Secondary Education, New Delhi',
    validity: '01/04/2024 to 31/03/2029 (5 Years Regular Affiliation)',
    docNumber: 'CBSE/AFF/GOV/REG/2026/84920',
    summary: 'Confirmation of provisional/regular composite affiliation up to Senior Secondary level (+2 stage) for all streams.',
  },
  'SOCIETY-REG-2026': {
    title: 'Societies Registration Act Certificate',
    authority: 'Registrar of Societies & Educational Trusts, Govt of India',
    validity: 'Permanent / Renewable 2028',
    docNumber: 'SOC/REG/TRUST/1988/4412',
    summary: 'Registration certificate of Sacred Heart Educational & Charitable Society managing the institution on a non-profit basis.',
  },
  'STATE-NOC-2026': {
    title: 'No Objection Certificate (NOC)',
    authority: 'Department of School Education, State Government',
    validity: 'Permanent No-Objection Status',
    docNumber: 'EDU/NOC/CBSE/SE-891/2026',
    summary: 'Official NOC granted by the State Education Department permitting CBSE affiliation and operations.',
  },
  'RTE-REC-2026': {
    title: 'Recognition Certificate under RTE Act, 2009',
    authority: 'District Education Officer (DEO) / Primary Education Directorate',
    validity: 'Valid up to 2027',
    docNumber: 'DEO/RTE/REC/2024-27/551',
    summary: 'Compliance with Right of Children to Free and Compulsory Education Act and State Norms for classes I to VIII.',
  },
  'BLDG-SAFE-2026': {
    title: 'Building Safety & Structural Stability Certificate',
    authority: 'Executive Engineer, Public Works Department (Building Division)',
    validity: 'Valid up to 31/12/2027',
    docNumber: 'PWD/BLDG-SAFETY/ENG/2024/712',
    summary: 'Structural audit confirming seismic safety resistance, NBC compliance, and structural integrity of all school blocks.',
  },
  'FIRE-SAFE-2026': {
    title: 'Fire Safety & Clearance Certificate (NOC)',
    authority: 'State Fire Service Department / Chief Fire Officer',
    validity: 'Valid up to 14/08/2027',
    docNumber: 'FIRE/NOC/SAFETY/SCH/2025/104',
    summary: 'Verification of dual fire hydrants, hose reels, smoke detectors, emergency staircases, and student evacuation drill preparedness.',
  },
  'WATER-SAN-2026': {
    title: 'Safe Drinking Water & Sanitary Condition Certificate',
    authority: 'Public Health Engineering Department (PHED)',
    validity: 'Valid up to 30/06/2027',
    docNumber: 'PHED/WATER-TEST/SAN/2025/992',
    summary: 'Laboratory potability test report and sanitary inspection confirming hygienic, WHO-grade RO drinking water across water stations.',
  },
};

export const DocumentViewerModal: React.FC = () => {
  const { activeDocCode, setActiveDocCode, config, showToast } = useSchool();

  if (!activeDocCode) return null;

  const cert = certificateMap[activeDocCode] || {
    title: `Statutory Document: ${activeDocCode}`,
    authority: 'Competent Regulatory Authority',
    validity: 'Session 2026–27',
    docNumber: `DOC-VERIFIED-${activeDocCode}`,
    summary: 'Official certified document on record with CBSE Mandatory Public Disclosure compliance.',
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in font-sans">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 overflow-hidden relative flex flex-col">
        {/* Header */}
        <div className="bg-slate-950 text-white p-6 relative">
          <button
            onClick={() => setActiveDocCode(null)}
            className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-1.5">
            <span className="text-[10px] font-mono font-bold bg-emerald-500 text-slate-950 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              CBSE Appendix-IX Verified
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Ref: {cert.docNumber}
            </span>
          </div>

          <h2 className="font-cinzel text-xl sm:text-2xl font-bold text-white pr-8">
            {cert.title}
          </h2>
        </div>

        {/* Certificate Display */}
        <div className="p-6 sm:p-8 space-y-6 text-slate-700">
          {/* Official Document Simulated Seal Card */}
          <div className="bg-slate-50 border-2 border-slate-200 rounded-2xl p-6 relative space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold block">
                  Issuing Authority
                </span>
                <strong className="text-slate-900 font-serif text-sm">
                  {cert.authority}
                </strong>
              </div>
              <ShieldCheck className="w-8 h-8 text-emerald-600 flex-shrink-0" />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs pt-2 border-t border-slate-200">
              <div>
                <span className="text-slate-400 block text-[11px]">Certificate Number:</span>
                <span className="font-mono font-bold text-slate-800">{cert.docNumber}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[11px]">Period of Validity:</span>
                <span className="font-semibold text-rose-950">{cert.validity}</span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-200">
              <span className="text-slate-400 block text-[11px] mb-1">Official Findings / Certification Scope:</span>
              <p className="text-xs text-slate-700 leading-relaxed bg-white p-3 rounded-lg border border-slate-200">
                {cert.summary}
              </p>
            </div>

            <div className="flex items-center gap-2 text-[11px] text-emerald-700 bg-emerald-50 p-2.5 rounded-lg border border-emerald-200">
              <CheckCircle2 className="w-4 h-4 flex-shrink-0" />
              <span>
                Digitally authenticated and counter-signed by School Management Committee & Principal ({config.principalName}).
              </span>
            </div>
          </div>
        </div>

        {/* Action Controls */}
        <div className="bg-slate-50 p-4 sm:px-8 border-t border-slate-200 flex items-center justify-between">
          <button
            onClick={() => window.print()}
            className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            <span>Print Certificate Copy</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                showToast(`Downloaded certified copy of ${cert.title}`);
              }}
              className="px-4 py-2 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
            >
              <Download className="w-4 h-4 text-amber-400" />
              <span>Download PDF</span>
            </button>
            <button
              onClick={() => setActiveDocCode(null)}
              className="px-5 py-2 bg-rose-900 hover:bg-rose-950 text-white rounded-xl text-xs font-bold cursor-pointer"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
