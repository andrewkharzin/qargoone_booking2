'use client';

import React, { Suspense } from 'react';
import { BookingWizard } from '@/components/bookings/BookingWizard';

export default function NewBookingPage() {
  return (
    <div className="h-full flex flex-col">
      <div className="mb-8 print:hidden">
        <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Create New Booking</h1>
        <p className="text-slate-500 text-sm mt-1">Follow the steps to generate a complete booking and compliance documents.</p>
      </div>
      
      <div className="flex-1">
        <Suspense fallback={<div className="p-8 text-center text-slate-500">Loading booking wizard...</div>}>
          <BookingWizard />
        </Suspense>
      </div>
    </div>
  );
}
