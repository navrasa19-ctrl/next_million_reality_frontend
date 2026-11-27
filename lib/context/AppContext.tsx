'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface AppContextType {
  theme: 'dark' | 'light';
  toggleTheme: () => void;

  // Request Report Modal
  isRequestModalOpen: boolean;
  selectedProjectForReport: string | null;
  openRequestModal: (projectName?: string) => void;
  closeRequestModal: () => void;

  // Project Quick View Modal
  quickViewProjectId: string | null;
  openQuickView: (projectId: string) => void;
  closeQuickView: () => void;

  // Right of Reply Modal
  isRightOfReplyOpen: boolean;
  replyBuilderName: string | null;
  openRightOfReply: (builderName?: string) => void;
  closeRightOfReply: () => void;

  // User & Report Request Storage
  user: { name: string; phone: string; email?: string } | null;
  setUser: (user: { name: string; phone: string; email?: string } | null) => void;

  // Compared Projects for Compare Tool
  comparedProjectIds: string[];
  toggleCompareProject: (id: string) => void;
  removeComparedProject: (id: string) => void;
  clearComparedProjects: () => void;


}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  // Modals
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [selectedProjectForReport, setSelectedProjectForReport] = useState<string | null>(null);

  const [quickViewProjectId, setQuickViewProjectId] = useState<string | null>(null);

  const [isRightOfReplyOpen, setIsRightOfReplyOpen] = useState(false);
  const [replyBuilderName, setReplyBuilderName] = useState<string | null>(null);

  // User and Requests
  const [user, setUser] = useState<{ name: string; phone: string; email?: string } | null>(null);
  useEffect(() => {
    let active = true;
    fetch('/api/session', { cache: 'no-store' }).then(async response => {
      if (response.ok) {
        const data = await response.json();
        if (active && data.user) setUser(data.user);
      }
    }).catch(() => {});
    return () => { active = false; };
  }, []);


  // Comparisons
  const [comparedProjectIds, setComparedProjectIds] = useState<string[]>(['aranya-heights', 'meadowline-residences']);

  // Initialize theme from localStorage
  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem('nm-theme') as 'dark' | 'light' | null;
      if (savedTheme === 'light' || savedTheme === 'dark') {
        document.documentElement.dataset.theme = savedTheme;
        requestAnimationFrame(() => {
          setTheme(savedTheme);
        });
      } else {
        document.documentElement.dataset.theme = 'dark';
      }
    } catch {
      document.documentElement.dataset.theme = 'dark';
    }
  }, []);

  const toggleTheme = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('nm-theme', next);
    } catch {
      // ignore
    }
  };

  const openRequestModal = (projectName?: string) => {
    if (projectName) {
      setSelectedProjectForReport(projectName);
    } else {
      setSelectedProjectForReport(null);
    }
    setIsRequestModalOpen(true);
  };

  const closeRequestModal = () => {
    setIsRequestModalOpen(false);
    setSelectedProjectForReport(null);
  };

  const openQuickView = (projectId: string) => {
    setQuickViewProjectId(projectId);
  };

  const closeQuickView = () => {
    setQuickViewProjectId(null);
  };

  const openRightOfReply = (builderName?: string) => {
    setReplyBuilderName(builderName || null);
    setIsRightOfReplyOpen(true);
  };

  const closeRightOfReply = () => {
    setIsRightOfReplyOpen(false);
    setReplyBuilderName(null);
  };

  const toggleCompareProject = (id: string) => {
    setComparedProjectIds(prev => {
      if (prev.includes(id)) {
        return prev.filter(x => x !== id);
      }
      if (prev.length >= 4) {
        alert('You can compare a maximum of 4 projects side-by-side.');
        return prev;
      }
      return [...prev, id];
    });
  };

  const removeComparedProject = (id: string) => {
    setComparedProjectIds(prev => prev.filter(x => x !== id));
  };

  const clearComparedProjects = () => {
    setComparedProjectIds([]);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        isRequestModalOpen,
        selectedProjectForReport,
        openRequestModal,
        closeRequestModal,
        quickViewProjectId,
        openQuickView,
        closeQuickView,
        isRightOfReplyOpen,
        replyBuilderName,
        openRightOfReply,
        closeRightOfReply,
        user,
        setUser,
        comparedProjectIds,
        toggleCompareProject,
        removeComparedProject,
        clearComparedProjects
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
