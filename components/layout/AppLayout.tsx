'use client';

import React, { useState, useEffect } from 'react';
import { Sidebar } from './Sidebar';
import { Header } from './Header';
import { TopNavigation } from './TopNavigation';

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [layoutMode, setLayoutMode] = useState<'sidebar' | 'header'>('sidebar');
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
    const saved = localStorage.getItem('layoutMode');
    if (saved === 'sidebar' || saved === 'header') {
      // eslint-disable-next-line react-hooks/set-state-in-effect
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
      <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
        <div className="w-64 bg-slate-900 hidden md:block"></div>
        <div className="flex-1 flex flex-col overflow-hidden">
          <div className="h-16 bg-white border-b border-slate-200"></div>
          <main className="flex-1 overflow-y-auto p-8">
            {children}
          </main>
        </div>
      </div>
    );
  }

  if (layoutMode === 'sidebar') {
    return (
      <div className="flex h-screen bg-slate-50 overflow-hidden font-sans">
        <Sidebar />
        <div className="flex-1 flex flex-col md:ml-64 overflow-hidden">
          <Header toggleLayout={toggleLayout} layoutMode={layoutMode} />
          <main className="flex-1 overflow-y-auto p-4 md:p-8">
            {children}
          </main>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-slate-50 overflow-hidden font-sans">
      <Header toggleLayout={toggleLayout} layoutMode={layoutMode} />
      <TopNavigation />
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
        {children}
      </main>
    </div>
  );
}
