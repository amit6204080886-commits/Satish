import React from 'react';
import { Bell, ChevronRight, Sparkles } from 'lucide-react';
import { latestNotices } from '../data/schoolData';
import { useSchool } from '../context/SchoolContext';

export const NoticeTicker: React.FC = () => {
  const { setSelectedNotice } = useSchool();

  return (
    <div className="bg-rose-950 text-white text-xs border-y border-amber-500/30 overflow-hidden relative shadow-inner">
      <div className="max-w-7xl mx-auto flex items-center">
        {/* Flash badge */}
        <div className="flex-shrink-0 bg-gradient-to-r from-amber-500 to-amber-600 text-slate-950 font-bold px-3.5 py-2 flex items-center gap-1.5 uppercase tracking-wider text-[11px] z-10 shadow-md">
          <Bell className="w-3.5 h-3.5 animate-bounce" />
          <span className="hidden sm:inline">Latest Flash</span>
          <span>Notice</span>
        </div>

        {/* Ticker marquee / scroller */}
        <div className="flex-1 overflow-x-auto no-scrollbar py-2 px-3 flex items-center gap-6 whitespace-nowrap">
          {latestNotices.map((notice, idx) => (
            <button
              key={notice.id}
              onClick={() => setSelectedNotice(notice)}
              className="group inline-flex items-center gap-2 text-slate-200 hover:text-amber-300 transition-colors text-left focus:outline-none"
            >
              {notice.isNew && (
                <span className="bg-rose-600 text-[9px] font-extrabold text-white px-1.5 py-0.2 rounded uppercase animate-pulse">
                  NEW
                </span>
              )}
              <span className="font-medium text-xs group-hover:underline truncate max-w-xs md:max-w-md lg:max-w-xl">
                {notice.title}
              </span>
              <span className="text-[10px] text-amber-400/80 font-mono">({notice.date})</span>
              <ChevronRight className="w-3 h-3 text-amber-400 group-hover:translate-x-0.5 transition-transform" />
              {idx !== latestNotices.length - 1 && (
                <span className="text-rose-800 font-bold ml-3">/</span>
              )}
            </button>
          ))}
        </div>

        {/* Quick view all notices anchor */}
        <a
          href="#notices"
          className="hidden md:flex items-center gap-1 flex-shrink-0 bg-rose-900/60 hover:bg-rose-900 text-amber-300 px-3 py-2 text-[11px] font-semibold border-l border-rose-800 transition-colors"
        >
          <Sparkles className="w-3 h-3" />
          <span>View All Circulars</span>
        </a>
      </div>
    </div>
  );
};
