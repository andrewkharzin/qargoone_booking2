'use client';

import React, { useState, useEffect } from 'react';
import { Search, Activity, Clock, CheckCircle2, AlertTriangle, FileText, User, ShieldCheck, PlaneTakeoff, XCircle, Link as LinkIcon, Box, ArrowRight } from 'lucide-react';
import { useBooking, Booking } from '@/components/context/BookingContext';

export default function TrackingPage() {
  const { bookings, getBookingByAwb } = useBooking();
  const [searchQuery, setSearchQuery] = useState('');
  const [searchedAwb, setSearchedAwb] = useState('');
  const [booking, setBooking] = useState<Booking | null>(null);
  const [hasSearched, setHasSearched] = useState(false);

  // Get 5 most recent non-draft bookings
  const recentBookings = bookings.filter(b => b.status !== 'DRAFT').slice(0, 5);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    
    setSearchedAwb(searchQuery);
    const found = getBookingByAwb(searchQuery);
    setBooking(found || null);
    setHasSearched(true);
  };

  const trackAwb = (awb: string) => {
    setSearchQuery(awb);
    setSearchedAwb(awb);
    const found = getBookingByAwb(awb);
    setBooking(found || null);
    setHasSearched(true);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-10">
        <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-indigo-100 text-indigo-600 mb-4">
          <Activity size={32} />
        </div>
        <h1 className="text-3xl font-bold text-slate-900 tracking-tight">AWB Tracking System</h1>
        <p className="text-slate-500 mt-2 max-w-xl mx-auto">Enter your Air Waybill number to track the status and view the complete audit trail of your booking.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 md:p-8 mb-8">
        <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-4">
          <div className="relative flex-1">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-12 pr-4 py-4 border-2 border-slate-200 rounded-xl leading-5 bg-slate-50 placeholder-slate-400 focus:outline-none focus:bg-white focus:ring-0 focus:border-indigo-500 text-lg font-mono transition-colors"
              placeholder="e.g. 125-11112222"
            />
          </div>
          <button 
            type="submit"
            className="px-8 py-4 bg-indigo-600 text-white font-bold rounded-xl hover:bg-indigo-700 transition-colors shadow-sm flex items-center justify-center whitespace-nowrap"
          >
            Track AWB
          </button>
        </form>

        {!hasSearched && recentBookings.length > 0 && (
          <div className="mt-8 pt-6 border-t border-slate-100">
            <h3 className="text-sm font-bold text-slate-500 uppercase tracking-wider mb-4">Recent Shipments</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              {recentBookings.map(b => (
                <button 
                  key={b.id}
                  onClick={() => trackAwb(b.awb)}
                  className="flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-indigo-300 hover:bg-indigo-50 transition-colors text-left"
                >
                  <div>
                    <div className="font-mono font-bold text-slate-900">{b.awb}</div>
                    <div className="text-xs text-slate-500 mt-1">{b.data.origin} → {b.data.dest}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-400" />
                </button>
              ))}
            </div>
          </div>
        )}
      </div>

      {hasSearched && !booking && (
        <div className="bg-rose-50 border border-rose-200 rounded-xl p-8 text-center">
          <AlertTriangle className="w-12 h-12 text-rose-400 mx-auto mb-3" />
          <h3 className="text-lg font-bold text-rose-900">AWB Not Found</h3>
          <p className="text-rose-700 mt-1">We couldn&apos;t find any records for AWB {searchedAwb}. Please check the number and try again.</p>
        </div>
      )}

      {hasSearched && booking && (
        <div className="space-y-8">
          {/* Status Summary Card */}
          <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
            <div className="p-6 border-b border-slate-100 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
              <div>
                <h2 className="text-2xl font-mono font-bold text-slate-900 flex items-center">
                  <FileText className="w-6 h-6 mr-3 text-indigo-600" />
                  {booking.awb}
                </h2>
                <p className="text-slate-500 mt-1 flex items-center">
                  <span className="font-bold text-slate-700">{booking.data.origin}</span>
                  <span className="mx-2">→</span>
                  <span className="font-bold text-slate-700">{booking.data.dest}</span>
                  <span className="mx-3 text-slate-300">|</span>
                  <span>{booking.data.pieces} pcs / {booking.data.weight} kg</span>
                </p>
              </div>
              <div className="flex flex-col items-end">
                <StatusBadge status={booking.status} />
                <span className="text-xs text-slate-400 mt-2 font-mono">Flight: {booking.data.flight} ({booking.data.date})</span>
              </div>
            </div>
            
            {/* Visual Progress Bar */}
            <div className="bg-slate-50 p-6">
              <div className="relative">
                <div className="overflow-hidden h-2 mb-4 text-xs flex rounded-full bg-slate-200">
                  <div style={{ width: booking.status === 'DRAFT' ? '25%' : booking.status === 'NN' || booking.status === 'PENDING_USER' ? '50%' : booking.status === 'KK' ? '100%' : '100%' }} className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${booking.status === 'XX' ? 'bg-rose-500' : 'bg-indigo-500 transition-all duration-500'}`}></div>
                </div>
                <div className="flex justify-between text-xs font-medium text-slate-500">
                  <div className={`text-center w-1/4 ${booking.status !== 'XX' ? 'text-indigo-700 font-bold' : ''}`}>Draft Created</div>
                  <div className={`text-center w-1/4 ${(booking.status === 'NN' || booking.status === 'PENDING_USER' || booking.status === 'KK') ? 'text-indigo-700 font-bold' : ''}`}>Requested (NN)</div>
                  <div className={`text-center w-1/4 ${booking.status === 'PENDING_USER' ? 'text-amber-600 font-bold' : booking.status === 'KK' ? 'text-indigo-700 font-bold' : ''}`}>Agent Review</div>
                  <div className={`text-right w-1/4 ${booking.status === 'KK' ? 'text-emerald-600 font-bold' : booking.status === 'XX' ? 'text-rose-600 font-bold' : ''}`}>
                    {booking.status === 'XX' ? 'Cancelled (XX)' : 'Confirmed (KK)'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Audit Trail Timeline - Blockchain Style */}
          <div className="bg-slate-900 rounded-2xl shadow-xl border border-slate-800 p-6 md:p-8 overflow-hidden relative">
            {/* Background decorative elements */}
            <div className="absolute top-0 right-0 -mt-10 -mr-10 w-40 h-40 bg-indigo-500 rounded-full blur-3xl opacity-20"></div>
            <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-40 h-40 bg-emerald-500 rounded-full blur-3xl opacity-20"></div>
            
            <div className="flex justify-between items-center mb-8 relative z-10">
              <h3 className="text-xl font-bold text-white flex items-center">
                <ShieldCheck className="w-6 h-6 mr-3 text-emerald-400" />
                Immutable Blockchain Audit Trail
              </h3>
              <div className="px-3 py-1 bg-slate-800 border border-slate-700 rounded-full text-xs font-mono text-slate-300 flex items-center">
                <Activity className="w-3 h-3 mr-2 text-emerald-400" />
                Network: Active
              </div>
            </div>
            
            <div className="relative border-l-2 border-slate-700 ml-6 space-y-8 z-10">
              {booking.events.slice().reverse().map((event, index) => {
                // Generate a fake hash for visual effect deterministically
                const hashBase = event.id.replace(/\D/g, '').padEnd(16, '0');
                const fakeHash = `0x${hashBase.substring(0, 8)}${hashBase.substring(8, 16)}...${hashBase.substring(12, 16)}`;
                
                return (
                  <div key={event.id} className="relative pl-8 group">
                    <div className={`absolute -left-[9px] top-1 w-4 h-4 rounded-full border-2 border-slate-900 ${
                      index === 0 ? 'bg-emerald-400 ring-4 ring-emerald-400/20' : 'bg-slate-600'
                    }`}></div>
                    
                    <div className="bg-slate-800/80 backdrop-blur-sm border border-slate-700 rounded-xl p-5 hover:border-indigo-500/50 transition-colors">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-3">
                        <h4 className={`font-bold flex items-center text-lg ${index === 0 ? 'text-white' : 'text-slate-300'}`}>
                          {event.action.includes('Confirmed') && <CheckCircle2 className="w-5 h-5 mr-2 text-emerald-400" />}
                          {event.action.includes('Cancelled') && <XCircle className="w-5 h-5 mr-2 text-rose-400" />}
                          {event.action.includes('Proposed') && <AlertTriangle className="w-5 h-5 mr-2 text-amber-400" />}
                          {event.action.includes('Requested') && <PlaneTakeoff className="w-5 h-5 mr-2 text-blue-400" />}
                          {event.action}
                        </h4>
                        <div className="flex flex-col items-end">
                          <span className="text-xs font-mono text-slate-400 bg-slate-900/50 px-2 py-1 rounded border border-slate-700">
                            {new Date(event.timestamp).toLocaleString()}
                          </span>
                        </div>
                      </div>
                      
                      <p className="text-sm text-slate-300 mb-4">{event.details}</p>
                      
                      <div className="flex flex-wrap gap-3 items-center pt-3 border-t border-slate-700/50">
                        <div className={`inline-flex items-center px-3 py-1 rounded-md text-xs font-medium border ${
                          event.actor === 'Forwarder' ? 'bg-indigo-900/30 text-indigo-300 border-indigo-700/50' : 
                          event.actor === 'Airline Agent' ? 'bg-emerald-900/30 text-emerald-300 border-emerald-700/50' : 
                          'bg-slate-800 text-slate-400 border-slate-600'
                        }`}>
                          <User className="w-3 h-3 mr-1.5" />
                          {event.actor}
                        </div>
                        
                        <div className="inline-flex items-center px-3 py-1 rounded-md text-xs font-mono text-slate-400 bg-slate-900/50 border border-slate-700/50">
                          <LinkIcon className="w-3 h-3 mr-1.5 text-slate-500" />
                          Tx: {fakeHash}
                        </div>
                        
                        <div className="inline-flex items-center px-3 py-1 rounded-md text-xs font-mono text-slate-400 bg-slate-900/50 border border-slate-700/50">
                          <Box className="w-3 h-3 mr-1.5 text-slate-500" />
                          Block: {15000000 + parseInt(event.id.replace(/\D/g, '').substring(0, 6) || '0')}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  let color = 'bg-slate-100 text-slate-800';
  let icon = null;

  switch (status) {
    case 'KK':
      color = 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20';
      icon = <CheckCircle2 className="w-4 h-4 mr-1.5" />;
      break;
    case 'DRAFT':
      color = 'bg-slate-100 text-slate-700 ring-1 ring-slate-500/20';
      icon = <Clock className="w-4 h-4 mr-1.5" />;
      break;
    case 'NN':
      color = 'bg-blue-50 text-blue-700 ring-1 ring-blue-600/20';
      icon = <FileText className="w-4 h-4 mr-1.5" />;
      break;
    case 'PENDING_USER':
      color = 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20';
      icon = <AlertTriangle className="w-4 h-4 mr-1.5" />;
      break;
    case 'XX':
      color = 'bg-rose-50 text-rose-700 ring-1 ring-rose-600/20';
      icon = <AlertTriangle className="w-4 h-4 mr-1.5" />;
      break;
  }

  return (
    <span className={`inline-flex items-center px-3 py-1.5 rounded-full text-sm font-bold uppercase tracking-wider ${color}`}>
      {icon}
      {status.replace('_', ' ')}
    </span>
  );
}
