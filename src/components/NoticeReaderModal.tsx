import React from 'react';
import { X, Calendar, Download, Printer, Share2, Pin, Users, FileText, CheckCircle2 } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export const NoticeReaderModal: React.FC = () => {
  const { selectedNotice, setSelectedNotice, showToast, config } = useSchool();

  if (!selectedNotice) return null;

  const handlePrint = () => {
    window.print();
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: selectedNotice.title,
        text: selectedNotice.summary,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(`${selectedNotice.title} - ${window.location.href}`);
      showToast('Notice link copied to clipboard!');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in font-sans">
      <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 overflow-hidden relative flex flex-col">
        {/* Header Ribbon */}
        <div className="bg-slate-950 text-white p-6 border-b border-slate-800 relative">
          <button
            onClick={() => setSelectedNotice(null)}
            className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-2 mb-2">
            <span className="text-[10px] font-bold bg-amber-400 text-slate-950 px-2.5 py-0.5 rounded-full uppercase tracking-wider">
              Official School Circular
            </span>
            <span className="text-xs text-slate-400 font-mono">
              Ref: SHS/CIRCULAR/2026/{selectedNotice.id.toUpperCase()}
            </span>
          </div>

          <h2 className="font-cinzel text-xl sm:text-2xl font-bold text-white leading-snug pr-8">
            {selectedNotice.title}
          </h2>

          <div className="flex flex-wrap items-center gap-4 mt-3 text-xs text-slate-400">
            <div className="flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>Published: <strong>{selectedNotice.date}</strong></span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-amber-400" />
              <span>Target: <strong>{selectedNotice.targetAudience || 'All Parents & Students'}</strong></span>
            </div>
          </div>
        </div>

        {/* Circular Content Body */}
        <div className="p-6 sm:p-8 flex-1 space-y-6 text-slate-700">
          {/* Institutional Letterhead Watermark Simulation */}
          <div className="border-b border-slate-200 pb-4 flex items-center justify-between">
            <div>
              <h3 className="font-cinzel font-bold text-base text-rose-950">
                {config.name}
              </h3>
              <p className="text-[11px] text-slate-500">
                {config.fullAddress} | Affiliated to CBSE New Delhi ({config.affiliationNo})
              </p>
            </div>
            <div className="text-right">
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                Authorized Signatory
              </span>
            </div>
          </div>

          <div className="space-y-4">
            <p className="text-sm font-semibold text-slate-900 leading-relaxed bg-slate-50 p-4 rounded-xl border border-slate-200">
              {selectedNotice.summary}
            </p>

            <div className="text-xs sm:text-sm text-slate-600 space-y-3 leading-relaxed">
              <p>
                This circular is issued in accordance with the Academic Council directives for the ongoing session {config.currentAcademicSession}. Parents and guardians are requested to take note of the above guidelines and ensure timely compliance.
              </p>
              <p>
                For further clarifications or assistance, kindly contact the school reception at <strong>{config.primaryPhone}</strong> or send an email inquiry to <strong>{config.primaryEmail}</strong>.
              </p>
            </div>
          </div>

          {/* Attached Document File Box */}
          {selectedNotice.pdfTitle && (
            <div className="bg-rose-50 border border-rose-200 rounded-2xl p-4 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-rose-900 text-white flex items-center justify-center flex-shrink-0">
                  <FileText className="w-5 h-5 text-amber-300" />
                </div>
                <div>
                  <div className="text-xs font-bold text-rose-950">
                    {selectedNotice.pdfTitle}
                  </div>
                  <div className="text-[11px] text-rose-800/80">
                    Format: PDF • Size: {selectedNotice.fileSize || '380 KB'} • Digitally Signed
                  </div>
                </div>
              </div>

              <button
                onClick={() => showToast(`Downloading ${selectedNotice.pdfTitle}...`)}
                className="px-3.5 py-1.5 bg-rose-900 hover:bg-rose-950 text-white text-xs font-bold rounded-lg flex items-center gap-1.5 cursor-pointer flex-shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download</span>
              </button>
            </div>
          )}
        </div>

        {/* Modal Footer Controls */}
        <div className="bg-slate-50 p-4 sm:px-8 border-t border-slate-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="px-3.5 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Notice</span>
            </button>
            <button
              onClick={handleShare}
              className="px-3.5 py-1.5 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 rounded-lg text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Share2 className="w-3.5 h-3.5" />
              <span>Share</span>
            </button>
          </div>

          <button
            onClick={() => setSelectedNotice(null)}
            className="px-5 py-1.5 bg-rose-900 hover:bg-rose-950 text-white rounded-lg text-xs font-bold cursor-pointer"
          >
            Close Circular
          </button>
        </div>
      </div>
    </div>
  );
};
