'use client';

import React from 'react';
import { OverviewCards } from '@/components/dashboard/OverviewCards';
import { RecentBookings } from '@/components/dashboard/RecentBookings';
import { ActiveFlights } from '@/components/dashboard/ActiveFlights';
import { ULDPlanner } from '@/components/cargo/ULDPlanner';
import { VolumetricCalculator } from '@/components/cargo/VolumetricCalculator';
import { Plus, Filter } from 'lucide-react';

export default function DashboardPage() {
  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Cargo Operations Dashboard</h1>
          <p className="text-slate-500 text-sm mt-1">Real-time overview of bookings, flights, and capacity.</p>
        </div>
        
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors">
            <Filter className="w-4 h-4 mr-2 text-slate-500" />
            Filter View
          </button>
          <button className="flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-blue-700 shadow-sm transition-colors">
            <Plus className="w-4 h-4 mr-2" />
            New Booking
          </button>
        </div>
      </div>
      
      <OverviewCards />
      
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        <div className="xl:col-span-2 h-[500px]">
          <RecentBookings />
        </div>
        <div className="h-[500px]">
          <ActiveFlights />
        </div>
      </div>
      
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 mb-8">
        <div className="xl:col-span-2 h-[600px]">
          <ULDPlanner />
        </div>
        <div className="h-[600px]">
          <VolumetricCalculator />
        </div>
      </div>
    </>
  );
}
