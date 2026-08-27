import React, { useState } from 'react';
import {
  Heart,
  Phone,
  Mail,
  MapPin,
  Clock,
  ShieldCheck,
  Award,
  ChevronRight,
  Send,
  Sparkles,
  ArrowUp,
  FileCheck,
  Download
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { CrestLogo } from './CrestLogo';

export const Footer: React.FC = () => {
  const {
    config,
    setIsProspectusModalOpen,
    setIsAdmissionModalOpen,
    setIsCustomizerOpen,
    showToast
  } = useSchool();

  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail || !newsletterEmail.includes('@')) {
      showToast('Please provide a valid email address');
      return;
    }
    setSubscribed(true);
    showToast('Subscribed to Sacred Heart School newsletter!');
    setNewsletterEmail('');
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950 text-slate-300 font-sans border-t border-slate-800 relative overflow-hidden">
      {/* Top Banner: CBSE Affiliation Badge */}
      <div className="bg-rose-950/80 border-b border-rose-900/60 py-4 px-4">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-amber-500 text-slate-950 flex items-center justify-center font-bold">
              <Award className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-white block">
                {config.board}
              </span>
              <span className="text-amber-300/90 text-[11px]">
                Affiliation No: <strong>{config.affiliationNo}</strong> | School Code: <strong>{config.schoolCode}</strong>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsAdmissionModalOpen(true)}
              className="bg-amber-400 hover:bg-amber-300 text-slate-950 font-bold px-4 py-1.5 rounded-lg text-xs transition-colors"
            >
              Apply for 2026–27
            </button>
            <button
              onClick={() => setIsProspectusModalOpen(true)}
              className="bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-700 px-3 py-1.5 rounded-lg text-xs transition-colors"
            >
              Prospectus PDF
            </button>
          </div>
        </div>
      </div>

      {/* Main Footer Links & Blocks */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Column 1: School Identity & Mission (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <CrestLogo size="md" variant="light" />
            <p className="text-xs sm:text-sm text-slate-400 leading-relaxed">
              Founded in {config.establishedYear}, Sacred Heart School is dedicated to holistic student-centered education, instilling unshakeable moral integrity, intellectual rigor, and compassion for society.
            </p>

            <div className="space-y-2 text-xs text-slate-400 pt-2 border-t border-slate-900">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-400 flex-shrink-0 mt-0.5" />
                <span>{config.fullAddress}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{config.primaryPhone} / {config.secondaryPhone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-400 flex-shrink-0" />
                <span>{config.primaryEmail}</span>
              </div>
            </div>
          </div>

          {/* Column 2: Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="font-cinzel font-bold text-sm text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Explore Portal
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#about" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-rose-600" />
                  <span>About Us</span>
                </a>
              </li>
              <li>
                <a href="#academics" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-rose-600" />
                  <span>Curriculum & Wings</span>
                </a>
              </li>
              <li>
                <a href="#facilities" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-rose-600" />
                  <span>Campus Facilities</span>
                </a>
              </li>
              <li>
                <a href="#admissions" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-rose-600" />
                  <span>Admissions 2026–27</span>
                </a>
              </li>
              <li>
                <a href="#activities" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-rose-600" />
                  <span>Events & Activities</span>
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-rose-600" />
                  <span>Photo Gallery</span>
                </a>
              </li>
              <li>
                <a href="#notices" className="hover:text-amber-400 transition-colors flex items-center gap-1.5">
                  <ChevronRight className="w-3 h-3 text-rose-600" />
                  <span>Notices & Circulars</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Statutory & Student Safety (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-cinzel font-bold text-sm text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Statutory & Governance
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a href="#disclosure" className="hover:text-amber-400 transition-colors flex items-center gap-1.5 text-slate-300 font-semibold">
                  <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Mandatory Public Disclosure</span>
                </a>
              </li>
              <li>
                <button
                  onClick={() => setIsProspectusModalOpen(true)}
                  className="hover:text-amber-400 transition-colors flex items-center gap-1.5 text-left cursor-pointer"
                >
                  <Download className="w-3.5 h-3.5 text-amber-400" />
                  <span>Fee Policy & Rules Booklet</span>
                </button>
              </li>
              <li className="pt-2 border-t border-slate-900">
                <span className="text-[11px] font-bold text-amber-400 block uppercase">
                  Student Safety & POCSO Cell
                </span>
                <span className="text-[11px] text-slate-400">
                  Zero-Tolerance Anti-Bullying Committee | 24x7 Helpline
                </span>
              </li>
              <li>
                <span className="text-[11px] font-bold text-rose-400 block uppercase">
                  Grievance Redressal Officer
                </span>
                <span className="text-[11px] text-slate-400">
                  Email: grievance@sacredheartschool.edu.in
                </span>
              </li>
            </ul>
          </div>

          {/* Column 4: Newsletter & Quick Configurator (3 cols) */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="font-cinzel font-bold text-sm text-white uppercase tracking-wider border-b border-slate-800 pb-2">
              Stay Connected
            </h4>
            <p className="text-xs text-slate-400 leading-relaxed">
              Subscribe to the Sacred Heart monthly chronicle, academic bulletins, and examination alerts.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Enter parent email address..."
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  className="w-full pl-3 pr-10 py-2 text-xs bg-slate-900 border border-slate-700 rounded-xl text-white focus:outline-none focus:ring-1 focus:ring-amber-400"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1/2 -translate-y-1/2 p-1.5 bg-rose-900 hover:bg-rose-800 text-white rounded-lg transition-colors cursor-pointer"
                  title="Subscribe"
                >
                  <Send className="w-3 h-3 text-amber-300" />
                </button>
              </div>
              {subscribed && (
                <span className="text-[11px] text-emerald-400 block">
                  ✓ Successfully subscribed to alerts!
                </span>
              )}
            </form>

            <div className="pt-3 border-t border-slate-900">
              <button
                onClick={() => setIsCustomizerOpen(true)}
                className="w-full py-2 bg-slate-900 hover:bg-slate-800 text-amber-300 border border-amber-500/30 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                <span>Customize School Placeholders</span>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Copyright & Back to Top Strip */}
      <div className="bg-slate-950 border-t border-slate-900 py-6 px-4">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <div>
            © {new Date().getFullYear()} {config.name}, {config.city}, {config.state}. All Rights Reserved.
            <span className="block sm:inline sm:ml-2 text-slate-600">
              Affiliated to CBSE, New Delhi | An ISO 9001:2015 Certified Educational Institution.
            </span>
          </div>

          <div className="flex items-center gap-4">
            <button
              onClick={() => setIsCustomizerOpen(true)}
              className="text-amber-500/80 hover:text-amber-400 underline cursor-pointer"
            >
              Edit Placeholders
            </button>
            <button
              onClick={scrollToTop}
              className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors cursor-pointer bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800"
            >
              <span>Back to Top</span>
              <ArrowUp className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
