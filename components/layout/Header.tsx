import React from 'react';
import { Bell, Search, User, Menu, LayoutPanelLeft, LayoutPanelTop, Plane } from 'lucide-react';

export function Header({ toggleLayout, layoutMode }: { toggleLayout?: () => void, layoutMode?: 'sidebar' | 'header' }) {
  return (
    <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-6 sticky top-0 z-10 w-full">
      <div className="flex items-center flex-1">
        <button className="lg:hidden p-2 mr-4 text-slate-500 hover:bg-slate-100 rounded-md">
          <Menu size={20} />
        </button>
        
        {layoutMode === 'header' && (
          <div className="flex items-center mr-8">
            <Plane className="w-6 h-6 text-blue-600 mr-3" />
            <span className="text-slate-900 font-bold text-lg tracking-tight">AeroCargo</span>
          </div>
        )}

        <div className="relative w-full max-w-md hidden md:block">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search size={16} className="text-slate-400" />
          </div>
          <input
            type="text"
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-slate-50 placeholder-slate-500 focus:outline-none focus:bg-white focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm transition duration-150 ease-in-out"
            placeholder="Search AWB, Flight, or Shipper..."
          />
        </div>
      </div>
      
      <div className="flex items-center space-x-4">
        {toggleLayout && (
          <button 
            onClick={toggleLayout}
            className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-md transition-colors flex items-center"
            title={layoutMode === 'sidebar' ? "Switch to Header Menu" : "Switch to Sidebar"}
          >
            {layoutMode === 'sidebar' ? <LayoutPanelTop size={20} /> : <LayoutPanelLeft size={20} />}
          </button>
        )}
        <div className="h-6 w-px bg-slate-200 mx-1"></div>
        <button className="p-2 text-slate-400 hover:text-slate-500 relative">
          <span className="absolute top-1.5 right-1.5 block h-2 w-2 rounded-full bg-red-500 ring-2 ring-white"></span>
          <Bell size={20} />
        </button>
        <div className="h-8 w-8 rounded-full bg-slate-200 flex items-center justify-center text-slate-600 font-medium">
          <User size={16} />
        </div>
      </div>
    </header>
  );
}
