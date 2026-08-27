import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  Clock,
  FileCheck,
  Download,
  Menu,
  X,
  Sliders,
  Sparkles,
  Search,
  GraduationCap
} from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { CrestLogo } from './CrestLogo';

interface NavItem {
  name: string;
  href: string;
  badge?: string;
}

const navItems: NavItem[] = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Academics', href: '#academics' },
  { name: 'Facilities', href: '#facilities' },
  { name: 'Admissions', href: '#admissions', badge: 'Open' },
  { name: 'Campus Life', href: '#campus-life' },
  { name: 'Activities', href: '#activities' },
  { name: 'Gallery', href: '#gallery' },
  { name: 'Notices', href: '#notices' },
  { name: 'Disclosure', href: '#disclosure' },
  { name: 'Contact', href: '#contact' },
];

export const Header: React.FC = () => {
  const {
    config,
    setIsCustomizerOpen,
    setIsAdmissionModalOpen,
    setIsProspectusModalOpen,
    searchQuery,
    setSearchQuery,
  } = useSchool();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Section spy
      const sections = navItems.map((item) => item.href.substring(1));
      const scrollPosition = window.scrollY + 200;

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i]);
        if (el && el.offsetTop <= scrollPosition) {
          setActiveSection(sections[i]);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 100;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-sans">
      {/* Top Notification / Info Strip */}
      <div className="bg-gradient-to-r from-slate-950 via-slate-900 to-slate-950 text-slate-200 text-xs py-2 px-4 border-b border-amber-500/20">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-y-2">
          {/* Left contact info */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <a
              href={`tel:${config.primaryPhone}`}
              className="flex items-center gap-1.5 hover:text-amber-400 transition-colors text-slate-300"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span className="font-medium tracking-wide">{config.primaryPhone}</span>
            </a>
            <a
              href={`mailto:${config.primaryEmail}`}
              className="hidden sm:flex items-center gap-1.5 hover:text-amber-400 transition-colors text-slate-300"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              <span>{config.primaryEmail}</span>
            </a>
            <div className="hidden lg:flex items-center gap-1.5 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-amber-400/80" />
              <span>{config.schoolTimingsSummer}</span>
            </div>
          </div>

          {/* Right quick badges & utilities */}
          <div className="flex items-center gap-3 sm:gap-4 ml-auto sm:ml-0">
            <div className="hidden md:flex items-center gap-1.5 bg-slate-800/80 px-2.5 py-0.5 rounded-full border border-slate-700/60 text-[11px] text-amber-300">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
              <span>CBSE Affil. No: <strong className="font-semibold text-white">{config.affiliationNo}</strong></span>
            </div>

            <button
              onClick={() => setIsProspectusModalOpen(true)}
              className="flex items-center gap-1 text-slate-300 hover:text-amber-300 text-[11px] font-medium transition-colors"
            >
              <Download className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden xs:inline">Prospectus</span>
            </button>

            <a
              href="#disclosure"
              onClick={(e) => handleNavClick(e, '#disclosure')}
              className="hidden sm:flex items-center gap-1 text-slate-300 hover:text-amber-300 text-[11px] font-medium transition-colors"
            >
              <FileCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Mandatory Disclosure</span>
            </a>

            {/* Customizer Button */}
            <button
              onClick={() => setIsCustomizerOpen(true)}
              title="Edit School Name, Location & Placeholders"
              className="flex items-center gap-1 bg-amber-500/20 hover:bg-amber-500/30 text-amber-300 border border-amber-500/40 px-2 py-0.5 rounded text-[11px] font-semibold transition-all shadow-sm"
            >
              <Sliders className="w-3 h-3 text-amber-300" />
              <span>Customize Info</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navigation Bar */}
      <nav
        className={`transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md shadow-lg shadow-slate-900/5 py-2.5 border-b border-slate-200/80'
            : 'bg-white shadow-sm py-3.5 border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
          {/* Logo & Brand */}
          <a
            href="#home"
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center group cursor-pointer focus:outline-none"
          >
            <CrestLogo size={isScrolled ? 'sm' : 'md'} variant="dark" />
          </a>

          {/* Desktop Navigation Links */}
          <div className="hidden xl:flex items-center gap-1 lg:gap-1.5">
            {navItems.map((item) => {
              const isActive = activeSection === item.href.substring(1);
              return (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-3 py-1.5 rounded-lg text-sm font-semibold transition-all duration-200 flex items-center gap-1 ${
                    isActive
                      ? 'text-rose-900 bg-rose-50/80 shadow-xs'
                      : 'text-slate-700 hover:text-rose-900 hover:bg-slate-50'
                  }`}
                >
                  {item.name}
                  {item.badge && (
                    <span className="text-[10px] font-bold bg-amber-500 text-slate-950 px-1.5 py-0.2 rounded-full uppercase tracking-tighter shadow-2xs">
                      {item.badge}
                    </span>
                  )}
                  {isActive && (
                    <span className="absolute bottom-0 left-3 right-3 h-0.5 bg-gradient-to-r from-rose-900 to-amber-500 rounded-full" />
                  )}
                </a>
              );
            })}
          </div>

          {/* Action CTAs & Mobile trigger */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Search Button */}
            <div className="relative">
              {isSearchOpen ? (
                <div className="flex items-center bg-slate-100 rounded-full px-3 py-1 border border-slate-300 shadow-inner">
                  <Search className="w-3.5 h-3.5 text-slate-500 mr-2" />
                  <input
                    type="text"
                    placeholder="Search sections, notices..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="bg-transparent text-xs text-slate-800 outline-none w-32 sm:w-44"
                    autoFocus
                  />
                  <button
                    onClick={() => {
                      setIsSearchOpen(false);
                      setSearchQuery('');
                    }}
                    className="text-slate-400 hover:text-slate-600"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 text-slate-600 hover:text-rose-900 hover:bg-slate-100 rounded-full transition-colors"
                  title="Search school portal"
                >
                  <Search className="w-4 h-4" />
                </button>
              )}
            </div>

            {/* Primary Online Admission CTA */}
            <button
              onClick={() => setIsAdmissionModalOpen(true)}
              className="relative inline-flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-lg font-bold text-xs sm:text-sm text-white bg-gradient-to-r from-rose-900 via-rose-800 to-rose-950 hover:from-rose-800 hover:to-rose-900 shadow-md hover:shadow-lg shadow-rose-950/20 border border-amber-400/40 transition-all transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <GraduationCap className="w-4 h-4 text-amber-300" />
              <span className="tracking-wide">Online Admission</span>
              <span className="hidden md:inline-block bg-amber-400 text-slate-950 text-[10px] font-extrabold px-1.5 py-0.5 rounded shadow-2xs">
                2026-27
              </span>
            </button>

            {/* Mobile Hamburger Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-lg text-slate-700 hover:text-rose-900 hover:bg-slate-100 focus:outline-none transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden fixed inset-x-0 top-[102px] bottom-0 bg-slate-950/60 backdrop-blur-sm z-40">
          <div className="bg-white border-b border-slate-200 shadow-2xl p-6 max-h-[80vh] overflow-y-auto">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pb-6 border-b border-slate-100">
              {navItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`flex items-center justify-between px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
                    activeSection === item.href.substring(1)
                      ? 'bg-rose-900 text-white shadow-sm'
                      : 'text-slate-700 hover:bg-slate-100 hover:text-rose-900'
                  }`}
                >
                  <span>{item.name}</span>
                  {item.badge && (
                    <span className="text-[10px] font-bold bg-amber-400 text-slate-950 px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </a>
              ))}
            </div>

            {/* Mobile Secondary Actions */}
            <div className="pt-5 space-y-3">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsAdmissionModalOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-rose-900 to-rose-800 text-white rounded-lg font-bold text-sm shadow-md"
              >
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span>Apply for Admission (2026-27)</span>
              </button>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setIsProspectusModalOpen(true);
                }}
                className="w-full flex items-center justify-center gap-2 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg font-semibold text-sm border border-slate-300"
              >
                <Download className="w-4 h-4 text-amber-600" />
                <span>Download Prospectus & Fee Chart</span>
              </button>

              <div className="pt-2 flex items-center justify-between text-xs text-slate-500 px-2">
                <span>Helpline: {config.primaryPhone}</span>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setIsCustomizerOpen(true);
                  }}
                  className="text-amber-700 font-semibold underline"
                >
                  Edit School Details
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
