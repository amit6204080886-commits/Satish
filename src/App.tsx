/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { SchoolProvider, useSchool } from './context/SchoolContext';
import { Header } from './components/Header';
import { NoticeTicker } from './components/NoticeTicker';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { LeadershipMessages } from './components/LeadershipMessages';
import { WhyChooseUs } from './components/WhyChooseUs';
import { AcademicsSection } from './components/AcademicsSection';
import { FacilitiesSection } from './components/FacilitiesSection';
import { CampusLife } from './components/CampusLife';
import { EventsActivities } from './components/EventsActivities';
import { NoticesSection } from './components/NoticesSection';
import { GallerySection } from './components/GallerySection';
import { VideoTourSection } from './components/VideoTourSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { AdmissionsSection } from './components/AdmissionsSection';
import { MandatoryDisclosure } from './components/MandatoryDisclosure';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

// Modals and interactive overlays
import { OnlineAdmissionModal } from './components/OnlineAdmissionModal';
import { NoticeReaderModal } from './components/NoticeReaderModal';
import { ProspectusModal } from './components/ProspectusModal';
import { DocumentViewerModal } from './components/DocumentViewerModal';
import { SchoolConfiguratorModal } from './components/SchoolConfiguratorModal';
import { QuickActionFloater } from './components/QuickActionFloater';
import { CheckCircle2 } from 'lucide-react';

const ToastNotification: React.FC = () => {
  const { toastMessage } = useSchool();

  if (!toastMessage) return null;

  return (
    <div className="fixed top-20 right-6 z-50 animate-fade-in pointer-events-none">
      <div className="bg-slate-900/95 backdrop-blur-md text-white text-xs font-semibold px-4 py-3 rounded-2xl shadow-2xl border border-amber-400/50 flex items-center gap-2.5 max-w-sm">
        <CheckCircle2 className="w-4 h-4 text-amber-400 flex-shrink-0" />
        <span>{toastMessage}</span>
      </div>
    </div>
  );
};

const MainContent: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-rose-900 selection:text-amber-200">
      {/* Sticky Header with Notice Ticker */}
      <Header />
      <NoticeTicker />

      {/* Main Sections */}
      <main>
        {/* 1. Cinematic Hero */}
        <HeroSection />

        {/* 2. About School */}
        <AboutSection />

        {/* 3. Leadership & Principal Message */}
        <LeadershipMessages />

        {/* 4. Why Choose Us (Pillars of Excellence) */}
        <WhyChooseUs />

        {/* 5. Academic Wings & Curriculum */}
        <AcademicsSection />

        {/* 6. World-Class Campus Facilities */}
        <FacilitiesSection />

        {/* 7. Student Life, Houses & Clubs */}
        <CampusLife />

        {/* 8. Events & Celebrations */}
        <EventsActivities />

        {/* 9. Notices & Circulars Bulletin */}
        <NoticesSection />

        {/* 10. Visual Gallery with Lightbox */}
        <GallerySection />

        {/* 11. Virtual Campus Video Tour */}
        <VideoTourSection />

        {/* 12. Community Testimonials */}
        <TestimonialsSection />

        {/* 13. Admissions Portal 2026–27 & Roadmap */}
        <AdmissionsSection />

        {/* 14. CBSE Mandatory Public Disclosure */}
        <MandatoryDisclosure />

        {/* 15. Contact & Interactive Location Map */}
        <ContactSection />
      </main>

      {/* 16. Comprehensive Footer */}
      <Footer />

      {/* Floating Action Cluster */}
      <QuickActionFloater />

      {/* Interactive Global Modals */}
      <OnlineAdmissionModal />
      <NoticeReaderModal />
      <ProspectusModal />
      <DocumentViewerModal />
      <SchoolConfiguratorModal />
      <ToastNotification />
    </div>
  );
};

export default function App() {
  return (
    <SchoolProvider>
      <MainContent />
    </SchoolProvider>
  );
}
