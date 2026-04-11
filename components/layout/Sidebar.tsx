'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Plane, Package, Users, FileText, Settings, BarChart3, LayoutDashboard, Calendar, Box, Briefcase, Activity, DollarSign, Tag, Globe } from 'lucide-react';

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-slate-900 text-slate-300 flex flex-col h-screen fixed left-0 top-0 border-r border-slate-800">
      <div className="h-16 flex items-center px-6 border-b border-slate-800">
        <Plane className="w-6 h-6 text-blue-500 mr-3" />
        <span className="text-white font-bold text-lg tracking-tight">AeroCargo</span>
      </div>
      
      <div className="flex-1 overflow-y-auto py-4">
        <nav className="space-y-1 px-3">
          <SidebarItem href="/" icon={<LayoutDashboard size={18} />} label="Dashboard" active={pathname === '/'} />
          <SidebarItem href="/network" icon={<Globe size={18} />} label="Command Center" badge="AI" active={pathname === '/network'} />
          <SidebarItem href="/bookings" icon={<Package size={18} />} label="Bookings" active={pathname === '/bookings'} />
          <SidebarItem href="/quotas" icon={<Briefcase size={18} />} label="Quotas & Agreements" active={pathname === '/quotas'} />
          <SidebarItem href="/flights" icon={<Plane size={18} />} label="Flights & Routing" active={pathname === '/flights'} />
          <SidebarItem href="/uld-planning" icon={<Box size={18} />} label="ULD Planning" badge="3D" active={pathname === '/uld-planning'} />
          <SidebarItem href="/awb" icon={<FileText size={18} />} label="AWB Management" active={pathname === '/awb'} />
          <SidebarItem href="/agent" icon={<Briefcase size={18} />} label="Agent Portal" active={pathname === '/agent'} />
          <SidebarItem href="/tracking" icon={<Activity size={18} />} label="AWB Tracking" active={pathname === '/tracking'} />
          <SidebarItem href="/parties" icon={<Users size={18} />} label="Parties" active={pathname === '/parties'} />
          <SidebarItem href="/products" icon={<Tag size={18} />} label="Products" active={pathname === '/products'} />
          <SidebarItem href="/tariffs" icon={<DollarSign size={18} />} label="Tariffs" active={pathname === '/tariffs'} />
          <SidebarItem href="/accounting" icon={<FileText size={18} />} label="Accounting" active={pathname === '/accounting'} />
          <SidebarItem href="#" icon={<Calendar size={18} />} label="Schedule" />
          <SidebarItem href="#" icon={<BarChart3 size={18} />} label="Reports" />
        </nav>
      </div>
      
      <div className="p-4 border-t border-slate-800">
        <nav className="space-y-1">
          <SidebarItem href="/profile" icon={<Users size={18} />} label="Profile" active={pathname === '/profile'} />
          <SidebarItem href="#" icon={<Settings size={18} />} label="Settings" />
        </nav>
      </div>
    </aside>
  );
}

function SidebarItem({ href, icon, label, active, badge }: { href: string, icon: React.ReactNode, label: string, active?: boolean, badge?: string }) {
  return (
    <Link
      href={href}
      className={`flex items-center px-3 py-2.5 rounded-md transition-colors ${
        active 
          ? 'bg-blue-600/10 text-blue-400 font-medium' 
          : 'hover:bg-slate-800 hover:text-white'
      }`}
    >
      <span className="mr-3">{icon}</span>
      <span className="flex-1 text-sm">{label}</span>
      {badge && (
        <span className="px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-blue-500 text-white rounded-full">
          {badge}
        </span>
      )}
    </Link>
  );
}
