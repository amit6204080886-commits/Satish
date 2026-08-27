import React from 'react';
import { Play, Sparkles, X, CheckCircle2, Video, Compass } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';

export const VideoTourSection: React.FC = () => {
  const { config, isVideoTourOpen, setIsVideoTourOpen, setIsAdmissionModalOpen } = useSchool();

  return (
    <section className="py-20 lg:py-24 bg-slate-950 text-white relative overflow-hidden font-sans border-t border-slate-800">
      {/* Ambient background glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-rose-900/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 bg-rose-900/60 border border-rose-700 px-3.5 py-1 rounded-full text-xs font-bold text-amber-300 uppercase tracking-widest">
            <Video className="w-3.5 h-3.5 text-amber-400" />
            <span>Virtual Experience</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight">
            Virtual Campus <span className="text-amber-400">Video Tour</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-rose-700 via-amber-400 to-rose-700 mx-auto rounded-full" />
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Take a cinematic bird’s-eye journey through our 12.5-acre state-of-the-art campus, vibrant digital classrooms, and lively student assemblies.
          </p>
        </div>

        {/* Video Banner Showcase Box */}
        <div className="relative max-w-5xl mx-auto rounded-3xl overflow-hidden shadow-2xl border border-slate-800 group">
          {/* High-res backdrop image */}
          <div className="relative h-80 sm:h-96 md:h-[450px]">
            <img
              src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?auto=format&fit=crop&w=1600&q=80"
              alt="Sacred Heart Virtual Campus Tour"
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-slate-950/30" />

            {/* Centered Glowing Play Trigger */}
            <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center">
              <button
                onClick={() => setIsVideoTourOpen(true)}
                className="relative flex items-center justify-center w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-tr from-amber-500 to-amber-300 text-slate-950 shadow-2xl shadow-amber-500/50 hover:scale-110 active:scale-95 transition-all duration-300 cursor-pointer group/btn"
                aria-label="Play School Video Tour"
              >
                <span className="absolute inset-0 rounded-full bg-amber-400 animate-ping opacity-40"></span>
                <Play className="w-8 h-8 sm:w-10 sm:h-10 fill-current ml-1 text-slate-950 group-hover/btn:text-rose-950 transition-colors" />
              </button>

              <h3 className="font-cinzel text-xl sm:text-2xl md:text-3xl font-extrabold text-white mt-6 tracking-wide drop-shadow-md">
                Experience Sacred Heart School in Motion
              </h3>
              <p className="text-xs sm:text-sm text-amber-200 mt-1 max-w-md">
                Click to launch our 4K institutional showcase video & campus overview
              </p>
            </div>

            {/* Bottom info bar */}
            <div className="absolute bottom-4 left-6 right-6 flex flex-wrap items-center justify-between text-xs text-slate-300 bg-slate-950/80 backdrop-blur-md px-4 py-2.5 rounded-xl border border-slate-800">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
                <span>Official Campus Film • 1080p Ultra HD</span>
              </div>
              <div className="hidden sm:flex items-center gap-4">
                <span>Classroom Walkthrough</span>
                <span>•</span>
                <span>STEM Laboratories</span>
                <span>•</span>
                <span>Sports Complex</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Video Modal Player */}
      {isVideoTourOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md animate-fade-in">
          <div className="bg-slate-900 rounded-3xl max-w-3xl w-full border border-slate-700 shadow-2xl overflow-hidden relative">
            <button
              onClick={() => setIsVideoTourOpen(false)}
              className="absolute top-4 right-4 z-10 bg-slate-800 hover:bg-rose-900 text-white p-2 rounded-full transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Simulated Clean Video Frame */}
            <div className="relative aspect-video bg-black flex items-center justify-center">
              <iframe
                className="w-full h-full"
                src="https://www.youtube-nocookie.com/embed/dQw4w9WgXcQ?autoplay=0"
                title="Sacred Heart School Virtual Tour"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>

            <div className="p-6 bg-slate-950 flex flex-wrap items-center justify-between gap-4">
              <div>
                <h4 className="font-cinzel font-bold text-lg text-white">
                  Sacred Heart Campus Tour
                </h4>
                <p className="text-xs text-slate-400">
                  {config.fullAddress}
                </p>
              </div>
              <button
                onClick={() => {
                  setIsVideoTourOpen(false);
                  setIsAdmissionModalOpen(true);
                }}
                className="px-5 py-2 bg-gradient-to-r from-amber-400 to-amber-500 text-slate-950 rounded-xl text-xs font-bold hover:from-amber-300 hover:to-amber-400 transition-all cursor-pointer"
              >
                Apply for Admission
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
