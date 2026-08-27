import React, { createContext, useContext, useState, useEffect } from 'react';
import { SchoolConfig, NoticeItem } from '../types';
import { initialSchoolConfig, latestNotices } from '../data/schoolData';

interface SchoolContextType {
  config: SchoolConfig;
  updateConfig: (newConfig: Partial<SchoolConfig>) => void;
  resetConfig: () => void;
  isCustomizerOpen: boolean;
  setIsCustomizerOpen: (open: boolean) => void;
  isAdmissionModalOpen: boolean;
  setIsAdmissionModalOpen: (open: boolean) => void;
  isProspectusModalOpen: boolean;
  setIsProspectusModalOpen: (open: boolean) => void;
  selectedNotice: NoticeItem | null;
  setSelectedNotice: (notice: NoticeItem | null) => void;
  activeDocCode: string | null;
  setActiveDocCode: (code: string | null) => void;
  isVideoTourOpen: boolean;
  setIsVideoTourOpen: (open: boolean) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const SchoolContext = createContext<SchoolContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'sacred_heart_school_config_v1';

export const SchoolProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [config, setConfig] = useState<SchoolConfig>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        return { ...initialSchoolConfig, ...JSON.parse(saved) };
      }
    } catch {
      // Fallback
    }
    return initialSchoolConfig;
  });

  const [isCustomizerOpen, setIsCustomizerOpen] = useState(false);
  const [isAdmissionModalOpen, setIsAdmissionModalOpen] = useState(false);
  const [isProspectusModalOpen, setIsProspectusModalOpen] = useState(false);
  const [selectedNotice, setSelectedNotice] = useState<NoticeItem | null>(null);
  const [activeDocCode, setActiveDocCode] = useState<string | null>(null);
  const [isVideoTourOpen, setIsVideoTourOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(config));
    } catch {
      // ignore
    }
  }, [config]);

  const updateConfig = (newConfig: Partial<SchoolConfig>) => {
    setConfig((prev) => ({ ...prev, ...newConfig }));
    showToast('School configuration updated successfully!');
  };

  const resetConfig = () => {
    setConfig(initialSchoolConfig);
    localStorage.removeItem(LOCAL_STORAGE_KEY);
    showToast('Reset to original Sacred Heart School placeholder defaults.');
  };

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 4000);
  };

  return (
    <SchoolContext.Provider
      value={{
        config,
        updateConfig,
        resetConfig,
        isCustomizerOpen,
        setIsCustomizerOpen,
        isAdmissionModalOpen,
        setIsAdmissionModalOpen,
        isProspectusModalOpen,
        setIsProspectusModalOpen,
        selectedNotice,
        setSelectedNotice,
        activeDocCode,
        setActiveDocCode,
        isVideoTourOpen,
        setIsVideoTourOpen,
        searchQuery,
        setSearchQuery,
        toastMessage,
        showToast,
      }}
    >
      {children}
    </SchoolContext.Provider>
  );
};

export const useSchool = () => {
  const context = useContext(SchoolContext);
  if (!context) {
    throw new Error('useSchool must be used within a SchoolProvider');
  }
  return context;
};
