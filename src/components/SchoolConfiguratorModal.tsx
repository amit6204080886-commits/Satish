import React, { useState } from 'react';
import { X, Sliders, RotateCcw, Check, Sparkles, School, MapPin } from 'lucide-react';
import { useSchool } from '../context/SchoolContext';
import { initialSchoolConfig } from '../data/schoolData';

export const SchoolConfiguratorModal: React.FC = () => {
  const { config, updateConfig, isCustomizerOpen, setIsCustomizerOpen, showToast } = useSchool();

  const [form, setForm] = useState({
    city: config.city,
    state: config.state,
    fullAddress: config.fullAddress,
    affiliationNo: config.affiliationNo,
    schoolCode: config.schoolCode,
    principalName: config.principalName,
    primaryPhone: config.primaryPhone,
    primaryEmail: config.primaryEmail,
  });

  if (!isCustomizerOpen) return null;

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateConfig({
      ...config,
      ...form,
    });
    showToast('School placeholders updated successfully!');
    setIsCustomizerOpen(false);
  };

  const handleReset = () => {
    updateConfig(initialSchoolConfig);
    setForm({
      city: initialSchoolConfig.city,
      state: initialSchoolConfig.state,
      fullAddress: initialSchoolConfig.fullAddress,
      affiliationNo: initialSchoolConfig.affiliationNo,
      schoolCode: initialSchoolConfig.schoolCode,
      principalName: initialSchoolConfig.principalName,
      primaryPhone: initialSchoolConfig.primaryPhone,
      primaryEmail: initialSchoolConfig.primaryEmail,
    });
    showToast('Reset to default editable placeholders');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in font-sans">
      <div className="bg-white rounded-3xl max-w-xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-slate-200 overflow-hidden relative">
        <div className="bg-slate-950 text-white p-6 relative">
          <button
            onClick={() => setIsCustomizerOpen(false)}
            className="absolute top-5 right-5 p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-full transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-400 text-slate-950 flex items-center justify-center font-bold">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <span className="text-[10px] font-mono font-bold text-amber-400 uppercase tracking-widest">
                Data Placeholder Editor
              </span>
              <h2 className="font-cinzel text-xl font-bold text-white">
                Customize School Details
              </h2>
            </div>
          </div>
        </div>

        <form onSubmit={handleSave} className="p-6 space-y-4 text-xs text-slate-700">
          <p className="text-slate-500 leading-relaxed bg-amber-50 p-3 rounded-xl border border-amber-200 text-[11px]">
            💡 As requested, all facts, locations, affiliation numbers and contact details use editable placeholders. You can dynamically adjust them here to see instant real-time updates across the entire website!
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="space-y-1">
              <label className="font-semibold text-slate-800">City / District</label>
              <input
                type="text"
                value={form.city}
                onChange={(e) => setForm({ ...form, city: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-900/30"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-800">State / Region</label>
              <input
                type="text"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-900/30"
              />
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label className="font-semibold text-slate-800">Full Campus Address</label>
              <input
                type="text"
                value={form.fullAddress}
                onChange={(e) => setForm({ ...form, fullAddress: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-900/30"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-800">CBSE Affiliation No.</label>
              <input
                type="text"
                value={form.affiliationNo}
                onChange={(e) => setForm({ ...form, affiliationNo: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-900/30 font-mono"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-800">CBSE School Code</label>
              <input
                type="text"
                value={form.schoolCode}
                onChange={(e) => setForm({ ...form, schoolCode: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-900/30 font-mono"
              />
            </div>

            <div className="space-y-1 sm:col-span-2">
              <label className="font-semibold text-slate-800">Principal Name</label>
              <input
                type="text"
                value={form.principalName}
                onChange={(e) => setForm({ ...form, principalName: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-900/30"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-800">Primary Phone</label>
              <input
                type="text"
                value={form.primaryPhone}
                onChange={(e) => setForm({ ...form, primaryPhone: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-900/30"
              />
            </div>

            <div className="space-y-1">
              <label className="font-semibold text-slate-800">Primary Email</label>
              <input
                type="text"
                value={form.primaryEmail}
                onChange={(e) => setForm({ ...form, primaryEmail: e.target.value })}
                className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg focus:ring-2 focus:ring-rose-900/30"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
            <button
              type="button"
              onClick={handleReset}
              className="px-3.5 py-2 text-slate-600 hover:text-rose-900 flex items-center gap-1 font-semibold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>

            <button
              type="submit"
              className="px-6 py-2.5 bg-rose-900 hover:bg-rose-950 text-white font-bold rounded-xl flex items-center gap-1.5 cursor-pointer shadow-md"
            >
              <Check className="w-4 h-4 text-amber-300" />
              <span>Save & Update App</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
