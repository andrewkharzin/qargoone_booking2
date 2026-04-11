'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Plane, Package, Users, FileText, Settings, BarChart3, LayoutDashboard, Calendar, Box, DollarSign, Tag, Globe, Briefcase } from 'lucide-react';

export function TopNavigation() {
  const pathname = usePathname();

  return (
    <div className="bg-slate-900 text-slate-300 border-b border-slate-800 hidden md:block">
      <div className="px-6 flex items-center justify-between h-14">
        <nav className="flex space-x-1 overflow-x-auto no-scrollbar">
          <NavItem href="/" icon={<LayoutDashboard size={16} />} label="Dashboard" active={pathname === '/'} />
          <NavItem href="/network" icon={<Globe size={16} />} label="Command Center" badge="AI" active={pathname === '/network'} />
          <NavItem href="/bookings" icon={<Package size={16} />} label="Bookings" active={pathname === '/bookings'} />
          <NavItem href="/quotas" icon={<Briefcase size={16} />} label="Quotas" active={pathname === '/quotas'} />
          <NavItem href="/flights" icon={<Plane size={16} />} label="Flights" active={pathname === '/flights'} />
          <NavItem href="/uld-planning" icon={<Box size={16} />} label="ULD Planning" badge="3D" active={pathname === '/uld-planning'} />
          <NavItem href="/awb" icon={<FileText size={16} />} label="AWB" active={pathname === '/awb'} />
          <NavItem href="/parties" icon={<Users size={16} />} label="Parties" active={pathname === '/parties'} />
          <NavItem href="/products" icon={<Tag size={16} />} label="Products" active={pathname === '/products'} />
          <NavItem href="/tariffs" icon={<DollarSign size={16} />} label="Tariffs" active={pathname === '/tariffs'} />
          <NavItem href="#" icon={<Calendar size={16} />} label="Schedule" />
          <NavItem href="#" icon={<BarChart3 size={16} />} label="Reports" />
        </nav>
        
        <div className="flex items-center pl-4 border-l border-slate-800">
          <NavItem href="/profile" icon={<Users size={16} />} label="Profile" active={pathname === '/profile'} />
          <NavItem href="#" icon={<Settings size={16} />} label="Settings" />
        </div>
      </div>
    </div>
  );
}

function NavItem({ href, icon, label, active, badge }: { href: string, icon: React.ReactNode, label: string, active?: boolean, badge?: string }) {
  return (
    <Link
      href={href}
      className={`flex items-center px-3 py-2 rounded-md transition-colors whitespace-nowrap ${
        active 
          ? 'bg-blue-600/10 text-blue-400 font-medium' 
          : 'hover:bg-slate-800 hover:text-white'
      }`}
    >
      <span className="mr-2">{icon}</span>
      <span className="text-sm">{label}</span>
      {badge && (
        <span className="ml-2 px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-blue-500 text-white rounded-full">
          {badge}
        </span>
      )}
    </Link>
  );
}
