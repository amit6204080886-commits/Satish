import React, { useState } from 'react';
import {
  Bell,
  Search,
  Filter,
  FileText,
  Download,
  Calendar,
  Pin,
  Sparkles,
  ChevronRight,
  ExternalLink,
  Users
} from 'lucide-react';
import { latestNotices } from '../data/schoolData';
import { NoticeCategory, NoticeItem } from '../types';
import { useSchool } from '../context/SchoolContext';

export const NoticesSection: React.FC = () => {
  const { setSelectedNotice, searchQuery: globalSearch } = useSchool();
  const [selectedCategory, setSelectedCategory] = useState<NoticeCategory>('all');
  const [localSearch, setLocalSearch] = useState('');

  const effectiveSearch = (globalSearch || localSearch).toLowerCase();

  const categories: { id: NoticeCategory; label: string }[] = [
    { id: 'all', label: 'All Notices' },
    { id: 'admission', label: 'Admissions' },
    { id: 'examination', label: 'Exams & Results' },
    { id: 'academic', label: 'Academics & PTM' },
    { id: 'circular', label: 'Circulars & Uniform' },
    { id: 'holiday', label: 'Holidays' },
  ];

  const filteredNotices = latestNotices.filter((item) => {
    const matchesCategory = selectedCategory === 'all' || item.category === selectedCategory;
    const matchesSearch =
      effectiveSearch === '' ||
      item.title.toLowerCase().includes(effectiveSearch) ||
      item.summary.toLowerCase().includes(effectiveSearch) ||
      item.category.toLowerCase().includes(effectiveSearch);
    return matchesCategory && matchesSearch;
  });

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'admission':
        return 'bg-amber-100 text-amber-900 border-amber-300';
      case 'examination':
        return 'bg-rose-100 text-rose-900 border-rose-300';
      case 'academic':
        return 'bg-blue-100 text-blue-900 border-blue-300';
      case 'holiday':
        return 'bg-emerald-100 text-emerald-900 border-emerald-300';
      default:
        return 'bg-slate-100 text-slate-800 border-slate-300';
    }
  };

  return (
    <section id="notices" className="py-20 lg:py-28 bg-white relative overflow-hidden font-sans border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 bg-rose-100 border border-rose-300 px-3 py-1 rounded-full text-xs font-bold text-rose-950 uppercase tracking-widest">
            <Bell className="w-3.5 h-3.5 text-rose-800" />
            <span>Official School Bulletin</span>
          </div>
          <h2 className="font-cinzel text-3xl sm:text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
            Latest Notices & <span className="text-rose-900">Circulars</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-rose-900 via-amber-500 to-rose-900 mx-auto rounded-full" />
          <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
            Stay updated with official announcements, examination datesheets, admission schedules, and school administration circulars.
          </p>
        </div>

        {/* Filter Toolbar & Search */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 bg-slate-50 p-4 rounded-2xl border border-slate-200/80">
          {/* Category Tabs */}
          <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat.id
                    ? 'bg-rose-950 text-amber-300 shadow-xs'
                    : 'bg-white hover:bg-slate-200 text-slate-700 border border-slate-200'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Box */}
          <div className="relative w-full md:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              placeholder="Search circulars..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-white border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-rose-900/30 text-slate-800"
            />
          </div>
        </div>

        {/* Notice Cards List */}
        {filteredNotices.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {filteredNotices.map((notice) => (
              <div
                key={notice.id}
                onClick={() => setSelectedNotice(notice)}
                className="bg-white rounded-2xl p-5 border border-slate-200 shadow-xs hover:shadow-lg hover:border-amber-400/60 transition-all duration-200 cursor-pointer flex flex-col justify-between group"
              >
                <div className="space-y-3">
                  {/* Top Metadata row */}
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase tracking-wider border ${getCategoryColor(
                          notice.category
                        )}`}
                      >
                        {notice.category}
                      </span>
                      {notice.isNew && (
                        <span className="bg-rose-600 text-[9px] font-black text-white px-1.5 py-0.2 rounded uppercase animate-pulse">
                          NEW
                        </span>
                      )}
                      {notice.isPinned && (
                        <span className="flex items-center gap-1 text-[10px] font-bold text-amber-700 bg-amber-50 px-2 py-0.5 rounded">
                          <Pin className="w-3 h-3 text-amber-600 fill-current" />
                          <span>Pinned</span>
                        </span>
                      )}
                    </div>

                    <div className="flex items-center gap-1 text-xs font-mono text-slate-500">
                      <Calendar className="w-3.5 h-3.5 text-slate-400" />
                      <span>{notice.date}</span>
                    </div>
                  </div>

                  {/* Notice Title */}
                  <h3 className="font-playfair text-base sm:text-lg font-bold text-slate-900 group-hover:text-rose-900 transition-colors leading-snug">
                    {notice.title}
                  </h3>

                  {/* Summary */}
                  <p className="text-xs text-slate-600 leading-relaxed line-clamp-2">
                    {notice.summary}
                  </p>
                </div>

                {/* Card Footer: Audience & Read button */}
                <div className="pt-4 mt-4 border-t border-slate-100 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500">
                    <Users className="w-3.5 h-3.5 text-slate-400" />
                    <span className="truncate max-w-[150px]">{notice.targetAudience || 'All Parents'}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    {notice.pdfTitle && (
                      <span className="hidden sm:inline-flex items-center gap-1 text-[10px] font-medium text-slate-500 bg-slate-100 px-2 py-0.5 rounded">
                        <FileText className="w-3 h-3 text-rose-700" />
                        <span>{notice.fileSize}</span>
                      </span>
                    )}
                    <span className="text-xs font-bold text-rose-900 group-hover:translate-x-1 transition-transform flex items-center gap-0.5">
                      <span>Read Circular</span>
                      <ChevronRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-12 bg-slate-50 rounded-2xl border border-slate-200 text-slate-500 text-sm">
            No notices match your current search query. Try selecting &quot;All Notices&quot;.
          </div>
        )}
      </div>
    </section>
  );
};
