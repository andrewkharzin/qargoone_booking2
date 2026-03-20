'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { TopNavigation } from './TopNavigation';
import { useAuth } from '../context/AuthContext';
import { LoginPage } from '../auth/LoginPage';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [layoutMode, setLayoutMode] = useState<'sidebar' | 'header'>('sidebar');
  const [mounted, setMounted] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const saved = localStorage.getItem('layoutMode');
    if (saved === 'sidebar' || saved === 'header') {
      setLayoutMode(saved);
    }
  }, []);

  const toggleLayout = () => {
    const newMode = layoutMode === 'sidebar' ? 'header' : 'sidebar';
    setLayoutMode(newMode);
    localStorage.setItem('layoutMode', newMode);
  };

  // Prevent hydration mismatch by not rendering layout-specific classes until mounted
  if (!mounted) {
    return (
      <div className="flex h-screen bg-slate-50 overflow-hidden font-sans print:h-auto print:bg-white">
        <div className="w-64 bg-slate-900 hidden md:block print:hidden"></div>
        <div className="flex-1 flex flex-col overflow-hidden print:overflow-visible">
          <div className="h-16 bg-white border-b border-slate-200 print:hidden"></div>
          <main className="flex-1 overflow-y-auto p-8 print:p-0 print:overflow-visible">
            {children}
          </main>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <LoginPage />;
  }

  if (layoutMode === 'sidebar') {
    return (
      <div className="flex h-screen bg-slate-50 overflow-hidden font-sans print:h-auto print:bg-white">
        <div className="print:hidden">
          <Sidebar />
        </div>
        <div className="flex-1 flex flex-col md:ml-64 overflow-hidden print:ml-0 print:overflow-visible">
          <div className="print:hidden">
            <Header toggleLayout={toggleLayout} layoutMode={layoutMode} />
          </div>
          <main className="flex-1 overflow-y-auto p-4 md:p-8 print:p-0 print:overflow-visible">
            {children}
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-slate-50 overflow-hidden font-sans print:h-auto print:bg-white">
      <div className="print:hidden">
        <Header toggleLayout={toggleLayout} layoutMode={layoutMode} />
        <TopNavigation />
      </div>
      <main className="flex-1 overflow-y-auto p-4 md:p-8 print:p-0 print:overflow-visible">
        {children}
      </main>
    </div>
  );
}
