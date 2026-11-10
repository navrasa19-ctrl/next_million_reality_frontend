'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { ReportRequest, DeveloperAuditEnquiry } from '@/types';
import { submitReportRequest, getBackendHealth } from '@/lib/api/services';

interface AppContextType {
  theme: 'dark' | 'light';
  toggleTheme: () => void;
  isBackendConnected: boolean;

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
  reportRequests: ReportRequest[];
  createReportRequest: (req: {
    projectName: string;
    userType: 'Home buyer' | 'Investor' | 'NRI' | 'Advisor' | 'Developer';
    fullName: string;
    phone: string;
    email?: string;
  }) => { success: boolean; isFree: boolean; referenceNumber: string; request: ReportRequest };
  hasUsedFreeReport: (phone: string) => boolean;

  // Compared Projects for Compare Tool
  comparedProjectIds: string[];
  toggleCompareProject: (id: string) => void;
  removeComparedProject: (id: string) => void;
  clearComparedProjects: () => void;

  // Developer Enquiries Intake
  developerEnquiries: DeveloperAuditEnquiry[];
  submitDeveloperEnquiry: (enquiry: Omit<DeveloperAuditEnquiry, 'id' | 'createdAt' | 'status'>) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const INITIAL_REQUESTS: ReportRequest[] = [
  {
    id: 'req-1',
    referenceNumber: 'NMR-2026-4812',
    projectName: 'Aranya Heights',
    userType: 'Home buyer',
    fullName: 'Aditya Sharma',
    phone: '+91 98112 34567',
    email: 'aditya.sharma@example.com',
    type: 'Lite',
    status: 'Ready',
    isFree: true,
    turnaroundHours: '24 hours',
    createdAt: '25 Oct 2026, 11:30 AM',
    assignedAnalyst: 'Pooja Verma (Sr Analyst)',
    downloadUrl: '#'
  },
  {
    id: 'req-2',
    referenceNumber: 'NMR-2026-3994',
    projectName: 'Meadowline Residences',
    userType: 'Investor',
    fullName: 'Rohan Malhotra',
    phone: '+91 99200 88123',
    email: 'rohan.m@investor.in',
    type: 'Full',
    status: 'In research',
    isFree: false,
    turnaroundHours: '48 hours',
    createdAt: '26 Oct 2026, 04:15 PM',
    assignedAnalyst: 'Karan Mehra (RERA Specialist)'
  }
];

const INITIAL_ENQUIRIES: DeveloperAuditEnquiry[] = [
  {
    id: 'enq-1',
    company: 'Apex Horizon Developers Pvt Ltd',
    projectName: 'Apex Sky Terraces (Sector 66)',
    contactName: 'Vikram Singhania (VP Marketing)',
    email: 'v.singhania@apexhorizon.example',
    phone: '+91 98100 12345',
    goals: 'Audit digital marketing lead claims and cross-check pricing transparency before launching Phase 2 tower bookings.',
    createdAt: '22 Oct 2026',
    status: 'Pending'
  }
];

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  const [isBackendConnected, setIsBackendConnected] = useState(false);

  // Check live backend connectivity
  useEffect(() => {
    let active = true;
    getBackendHealth().then((h) => {
      if (active) setIsBackendConnected(h.online);
    }).catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  // Modals
  const [isRequestModalOpen, setIsRequestModalOpen] = useState(false);
  const [selectedProjectForReport, setSelectedProjectForReport] = useState<string | null>(null);

  const [quickViewProjectId, setQuickViewProjectId] = useState<string | null>(null);

  const [isRightOfReplyOpen, setIsRightOfReplyOpen] = useState(false);
  const [replyBuilderName, setReplyBuilderName] = useState<string | null>(null);

  // User and Requests
  const [user, setUser] = useState<{ name: string; phone: string; email?: string } | null>(null);
  const [reportRequests, setReportRequests] = useState<ReportRequest[]>(INITIAL_REQUESTS);

  // Comparisons
  const [comparedProjectIds, setComparedProjectIds] = useState<string[]>(['aranya-heights', 'meadowline-residences']);
  const [developerEnquiries, setDeveloperEnquiries] = useState<DeveloperAuditEnquiry[]>(INITIAL_ENQUIRIES);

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

  const hasUsedFreeReport = (phone: string) => {
    const cleanPhone = phone.replace(/[^0-9]/g, '');
    return reportRequests.some(r => r.phone.replace(/[^0-9]/g, '') === cleanPhone && r.isFree);
  };

  const createReportRequest = (req: {
    projectName: string;
    userType: 'Home buyer' | 'Investor' | 'NRI' | 'Advisor' | 'Developer';
    fullName: string;
    phone: string;
    email?: string;
  }) => {
    const alreadyUsed = hasUsedFreeReport(req.phone);
    const isFree = !alreadyUsed;
    const refNum = `NMR-2026-${Math.floor(1000 + Math.random() * 9000)}`;
    const newRequest: ReportRequest = {
      id: `req-${Date.now()}`,
      referenceNumber: refNum,
      projectName: req.projectName,
      userType: req.userType,
      fullName: req.fullName,
      phone: req.phone,
      email: req.email,
      type: isFree ? 'Lite' : 'Full',
      status: 'Requested',
      isFree,
      turnaroundHours: isFree ? '24 hours' : '48 hours',
      createdAt: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }) + ', ' + new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
      assignedAnalyst: 'Assigned to Research Desk'
    };

    setReportRequests(prev => [newRequest, ...prev]);
    setUser({ name: req.fullName, phone: req.phone, email: req.email });

    // Asynchronously dispatch to deployed backend API
    submitReportRequest({
      userType: req.userType,
      name: req.fullName,
      phone: req.phone,
      projectName: req.projectName,
      email: req.email,
      consent: true,
    }).then((res) => {
      if (res.backendSynced && res.referenceNumber) {
        // Update request with backend reference number if generated
        setReportRequests(prev =>
          prev.map(r => r.id === newRequest.id ? { ...r, referenceNumber: res.referenceNumber } : r)
        );
      }
    }).catch(() => {});

    return { success: true, isFree, referenceNumber: refNum, request: newRequest };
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

  const submitDeveloperEnquiry = (enquiry: Omit<DeveloperAuditEnquiry, 'id' | 'createdAt' | 'status'>) => {
    const newEnquiry: DeveloperAuditEnquiry = {
      id: `enq-${Date.now()}`,
      ...enquiry,
      createdAt: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }),
      status: 'Pending'
    };
    setDeveloperEnquiries(prev => [newEnquiry, ...prev]);
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        isBackendConnected,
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
        reportRequests,
        createReportRequest,
        hasUsedFreeReport,
        comparedProjectIds,
        toggleCompareProject,
        removeComparedProject,
        clearComparedProjects,
        developerEnquiries,
        submitDeveloperEnquiry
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
