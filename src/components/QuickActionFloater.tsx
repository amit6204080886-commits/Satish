import React, { useState, useEffect } from 'react';
import {
  GraduationCap,
  PhoneCall,
  Sliders,
  ChevronUp,
  MessageCircle,
  FileText
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export const QuickActionFloater: React.FC = () => {
  const {
    config,
    setIsAdmissionModalOpen,
    setIsCustomizerOpen,
    setIsProspectusModalOpen
  } = useSchool();

  const [showBackToTop, setShowBackToTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowBackToTop(true);
      } else {
        setShowBackToTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-3 font-sans">
      {/* Floating Admission Button */}
      <button
        onClick={() => setIsAdmissionModalOpen(true)}
        className="hidden sm:flex items-center gap-2 bg-gradient-to-r from-rose-900 via-rose-800 to-rose-950 hover:from-rose-800 hover:to-rose-900 text-white px-4 py-3 rounded-full shadow-2xl border-2 border-amber-400/80 hover:scale-105 transition-all duration-300 group cursor-pointer"
        title="Apply Online for Admission 2026-27"
      >
        <div className="w-6 h-6 rounded-full bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
          <GraduationCap className="w-3.5 h-3.5" />
        </div>
        <span className="font-cinzel text-xs font-bold tracking-wide text-amber-300 group-hover:text-white transition-colors">
          Online Admission 2026–27
        </span>
      </button>

      {/* Quick Actions Cluster */}
      <div className="flex items-center gap-2">
        {/* Placeholder Customizer */}
        <button
          onClick={() => setIsCustomizerOpen(true)}
          className="p-3 bg-slate-900 hover:bg-slate-800 text-amber-300 rounded-full shadow-xl border border-slate-700 hover:scale-110 transition-all cursor-pointer"
          title="Edit School Location & Placeholders"
          aria-label="Edit School Data"
        >
          <Sliders className="w-4 h-4" />
        </button>

        {/* Quick Call */}
        <a
          href={`tel:${config.primaryPhone}`}
          className="p-3 bg-emerald-700 hover:bg-emerald-600 text-white rounded-full shadow-xl hover:scale-110 transition-all cursor-pointer"
          title={`Call Admissions Helpline: ${config.primaryPhone}`}
          aria-label="Call Admissions Helpline"
        >
          <PhoneCall className="w-4 h-4" />
        </a>

        {/* Back to Top */}
        {showBackToTop && (
          <button
            onClick={scrollToTop}
            className="p-3 bg-rose-950 hover:bg-rose-900 text-amber-300 rounded-full shadow-xl border border-amber-500/40 hover:scale-110 transition-all cursor-pointer animate-fade-in"
            title="Scroll to Top"
            aria-label="Scroll to Top"
          >
            <ChevronUp className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
