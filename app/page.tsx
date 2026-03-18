'use client';

import React from 'react';
import { OverviewCards } from '@/components/dashboard/OverviewCards';
import { RecentBookings } from '@/components/dashboard/RecentBookings';
import { ActiveFlights } from '@/components/dashboard/ActiveFlights';
import { ULDPlanner } from '@/components/cargo/ULDPlanner';
import { VolumetricCalculator } from '@/components/cargo/VolumetricCalculator';
import { Plus, Filter, AlertTriangle, ArrowRight } from 'lucide-react';
import { useBooking } from '@/components/context/BookingContext';
import Link from 'next/link';

export default function DashboardPage() {
  const { bookings, role } = useBooking();
  
  const pendingBookings = bookings.filter(b => b.status === 'PENDING_USER');
  const showActionRequired = role === 'Forwarder' && pendingBookings.length > 0;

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
          <Link href="/bookings/new" className="flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-blue-700 shadow-sm transition-colors">
            <Plus className="w-4 h-4 mr-2" />
            New Booking
          </Link>
        </div>
      </div>
      
      {showActionRequired && (
        <div className="mb-8 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start justify-between">
          <div className="flex items-start">
            <div className="bg-amber-100 p-2 rounded-lg mr-4">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-amber-900">Action Required: Agent Modifications</h3>
              <p className="text-amber-700 mt-1">
                You have {pendingBookings.length} booking(s) where the airline agent has proposed changes. Please review and accept them to confirm your bookings.
              </p>
            </div>
          </div>
          <Link 
            href="/bookings" 
            className="px-4 py-2 bg-amber-600 text-white rounded-lg text-sm font-medium hover:bg-amber-700 transition-colors flex items-center whitespace-nowrap"
          >
            Review Changes <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      )}
      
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
