'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { 
  ArrowLeft, Printer, Download, FileText, MapPin, Plane, Package, 
  ShieldCheck, Clock, CheckCircle2, XCircle, AlertTriangle, User, 
  Box, PlaneTakeoff, Link as LinkIcon, Edit, Eye
} from 'lucide-react';
import { useBooking, Booking } from '@/components/context/BookingContext';
import { AWBForm } from '@/components/awb/AWBForm';
import { DGDForm } from '@/components/documents/DGDForm';

export default function BookingDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { getBookingByAwb, userAcceptChanges, cancelBooking, role } = useBooking();
  
  const [booking, setBooking] = useState<Booking | null>(null);
  const [activeTab, setActiveTab] = useState('details');
  const [activeDoc, setActiveDoc] = useState('awb');

  useEffect(() => {
    if (params.awb) {
      const found = getBookingByAwb(params.awb as string);
      if (found) {
        setBooking(found);
      }
    }
  }, [params.awb, getBookingByAwb]);

  if (!booking) {
    return (
      <div className="flex flex-col items-center justify-center h-[60vh]">
        <AlertTriangle className="w-16 h-16 text-amber-500 mb-4" />
        <h1 className="text-2xl font-bold text-slate-900">Booking Not Found</h1>
        <p className="text-slate-500 mt-2">The AWB number {params.awb} could not be found.</p>
        <button 
          onClick={() => router.push('/bookings')}
          className="mt-6 px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700"
        >
          Return to Bookings
        </button>
      </div>
    );
  }

  const handlePrint = () => {
    window.print();
  };

  const isActionRequired = role === 'Forwarder' && booking.status === 'PENDING_USER';

  return (
    <div className="pb-12">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4 print:hidden">
        <div className="flex items-center">
          <button 
            onClick={() => router.push('/bookings')}
            className="mr-4 p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-100 rounded-full transition-colors"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <div className="flex items-center space-x-3">
              <h1 className="text-2xl font-bold text-slate-900 tracking-tight font-mono">
                {booking.awb}
              </h1>
              <StatusBadge status={booking.status} />
            </div>
            <p className="text-slate-500 text-sm mt-1">
              Created on {new Date(booking.createdAt).toLocaleDateString()} at {new Date(booking.createdAt).toLocaleTimeString()}
            </p>
          </div>
        </div>
        
        <div className="flex space-x-3">
          {booking.status === 'DRAFT' && (
            <button 
              onClick={() => router.push(`/bookings/new?draftAwb=${booking.awb}`)}
              className="flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm"
            >
              <Edit className="w-4 h-4 mr-2" />
              Edit Draft
            </button>
          )}
          <button 
            onClick={handlePrint}
            className="flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm"
          >
            <Printer className="w-4 h-4 mr-2 text-slate-500" />
            Print
          </button>
          <button className="flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-blue-700 shadow-sm">
            <Download className="w-4 h-4 mr-2" />
            Export Data
          </button>
        </div>
      </div>

      {/* Action Required Banner */}
      {isActionRequired && (
        <div className="mb-6 bg-amber-50 border border-amber-200 rounded-xl p-4 flex items-start justify-between print:hidden">
          <div className="flex items-start">
            <div className="bg-amber-100 p-2 rounded-lg mr-4">
              <AlertTriangle className="w-6 h-6 text-amber-600" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-amber-900">Action Required: Agent Modifications</h3>
              <p className="text-amber-700 mt-1">
                The airline agent has proposed changes to this booking. Please review them in the Audit Trail or Bookings list to confirm.
              </p>
            </div>
          </div>
          <div className="flex space-x-2">
            <button 
              onClick={() => cancelBooking(booking.id)}
              className="px-4 py-2 bg-white border border-rose-200 text-rose-700 rounded-lg text-sm font-medium hover:bg-rose-50"
            >
              Reject
            </button>
            <button 
              onClick={() => userAcceptChanges(booking.id)}
              className="px-4 py-2 bg-amber-600 text-white rounded-lg text-sm font-medium hover:bg-amber-700"
            >
              Accept Changes
            </button>
          </div>
        </div>
      )}

      {/* Quick Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6 print:hidden">
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase mb-1 flex items-center">
            <MapPin className="w-3.5 h-3.5 mr-1" /> Routing
          </div>
          <div className="text-lg font-bold text-slate-900 flex items-center">
            {booking.data.origin} <ArrowLeft className="w-4 h-4 mx-2 text-slate-400 rotate-180" /> {booking.data.dest}
          </div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase mb-1 flex items-center">
            <Plane className="w-3.5 h-3.5 mr-1" /> Flight
          </div>
          <div className="text-lg font-bold text-slate-900 font-mono">{booking.data.flight}</div>
          <div className="text-xs text-slate-500">{booking.data.date}</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase mb-1 flex items-center">
            <Package className="w-3.5 h-3.5 mr-1" /> Pieces
          </div>
          <div className="text-lg font-bold text-slate-900 font-mono">{booking.data.pieces}</div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase mb-1 flex items-center">
            <Box className="w-3.5 h-3.5 mr-1" /> Weight
          </div>
          <div className="text-lg font-bold text-slate-900 font-mono">{booking.data.weight} <span className="text-sm font-normal text-slate-500">kg</span></div>
        </div>
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="text-xs font-medium text-slate-500 uppercase mb-1 flex items-center">
            <Box className="w-3.5 h-3.5 mr-1" /> Volume
          </div>
          <div className="text-lg font-bold text-slate-900 font-mono">{booking.data.volume} <span className="text-sm font-normal text-slate-500">m³</span></div>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200 mb-6 print:hidden">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('details')}
            className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm flex items-center ${
              activeTab === 'details'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            <FileText className="w-4 h-4 mr-2" />
            Booking Details
          </button>
          <button
            onClick={() => setActiveTab('documents')}
            className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm flex items-center ${
              activeTab === 'documents'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            <Printer className="w-4 h-4 mr-2" />
            Documents
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm flex items-center ${
              activeTab === 'audit'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            <ShieldCheck className="w-4 h-4 mr-2" />
            Audit Trail
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      <div className="print:block">
        
        {/* DETAILS TAB */}
        {(activeTab === 'details' || typeof window === 'undefined') && (
          <div className="space-y-6 print:block">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Shipper & Consignee */}
              <div className="space-y-6">
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 font-bold text-slate-800 flex items-center">
                    <User className="w-4 h-4 mr-2 text-slate-500" /> Shipper Information
                  </div>
                  <div className="p-4 space-y-3">
                    <div>
                      <div className="text-xs font-medium text-slate-500 uppercase">Name</div>
                      <div className="text-sm font-medium text-slate-900">{booking.data.shipperName || '—'}</div>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-slate-500 uppercase">Address</div>
                      <div className="text-sm text-slate-700 whitespace-pre-line">{booking.data.shipperAddress || '—'}</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Account No.</div>
                        <div className="text-sm font-mono text-slate-900">{booking.data.shipperAccount || '—'}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 font-bold text-slate-800 flex items-center">
                    <User className="w-4 h-4 mr-2 text-slate-500" /> Consignee Information
                  </div>
                  <div className="p-4 space-y-3">
                    <div>
                      <div className="text-xs font-medium text-slate-500 uppercase">Name</div>
                      <div className="text-sm font-medium text-slate-900">{booking.data.consigneeName || '—'}</div>
                    </div>
                    <div>
                      <div className="text-xs font-medium text-slate-500 uppercase">Address</div>
                      <div className="text-sm text-slate-700 whitespace-pre-line">{booking.data.consigneeAddress || '—'}</div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Account No.</div>
                        <div className="text-sm font-mono text-slate-900">{booking.data.consigneeAccount || '—'}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Routing & Cargo Details */}
              <div className="space-y-6">
                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 font-bold text-slate-800 flex items-center">
                    <Plane className="w-4 h-4 mr-2 text-slate-500" /> Flight & Routing
                  </div>
                  <div className="p-4">
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Origin</div>
                        <div className="text-lg font-bold text-slate-900">{booking.data.origin || '—'}</div>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Destination</div>
                        <div className="text-lg font-bold text-slate-900">{booking.data.dest || '—'}</div>
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Flight Number</div>
                        <div className="text-sm font-mono font-medium text-slate-900">{booking.data.flight || '—'}</div>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Flight Date</div>
                        <div className="text-sm font-medium text-slate-900">{booking.data.date || '—'}</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
                  <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 font-bold text-slate-800 flex items-center">
                    <Package className="w-4 h-4 mr-2 text-slate-500" /> Cargo Details
                  </div>
                  <div className="p-4 space-y-4">
                    <div className="grid grid-cols-3 gap-4">
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Pieces</div>
                        <div className="text-sm font-mono font-medium text-slate-900">{booking.data.pieces || '0'}</div>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Gross Weight</div>
                        <div className="text-sm font-mono font-medium text-slate-900">{booking.data.weight || '0.0'} kg</div>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Volume</div>
                        <div className="text-sm font-mono font-medium text-slate-900">{booking.data.volume || '0.0'} m³</div>
                      </div>
                    </div>
                    
                    <div>
                      <div className="text-xs font-medium text-slate-500 uppercase">Nature and Quantity of Goods</div>
                      <div className="text-sm text-slate-900 mt-1 p-3 bg-slate-50 rounded-lg border border-slate-100 whitespace-pre-line">
                        {booking.data.natureOfGoods || '—'}
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Special Handling Codes (SHC)</div>
                        <div className="flex flex-wrap gap-1 mt-1">
                          {booking.data.shc ? booking.data.shc.split(',').map((code, i) => (
                            <span key={i} className="px-2 py-0.5 bg-slate-100 text-slate-700 text-xs font-bold rounded border border-slate-200">
                              {code.trim()}
                            </span>
                          )) : <span className="text-sm text-slate-500">—</span>}
                        </div>
                      </div>
                      <div>
                        <div className="text-xs font-medium text-slate-500 uppercase">Commodity Item No.</div>
                        <div className="text-sm font-mono text-slate-900 mt-1">{booking.data.commodityItemNo || '—'}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* DOCUMENTS TAB */}
        {activeTab === 'documents' && (
          <div className="space-y-6 print:block">
            <div className="flex space-x-2 border-b border-slate-200 pb-4 print:hidden">
              <button
                onClick={() => setActiveDoc('awb')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeDoc === 'awb' ? 'bg-blue-100 text-blue-700' : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                Air Waybill (e-AWB)
              </button>
              <button
                onClick={() => setActiveDoc('dgd')}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  activeDoc === 'dgd' ? 'bg-blue-100 text-blue-700' : 'bg-white text-slate-600 hover:bg-slate-50 border border-slate-200'
                }`}
              >
                Dangerous Goods (DGD)
              </button>
            </div>

            <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 overflow-x-auto print:p-0 print:border-none print:shadow-none">
              {activeDoc === 'awb' && (
                <div className="min-w-[800px] pointer-events-none">
                  {/* We render the AWBForm but make it read-only via pointer-events-none */}
                  <AWBForm awbNumber={booking.awb} isNew={false} txHash={booking.id} data={booking.data} />
                </div>
              )}
              {activeDoc === 'dgd' && (
                <div className="min-w-[800px] pointer-events-none">
                  <DGDForm data={booking.data} />
                </div>
              )}
            </div>
          </div>
        )}

        {/* AUDIT TRAIL TAB */}
        {activeTab === 'audit' && (
          <div className="bg-[#0a0f1a] rounded-2xl border border-slate-800 shadow-2xl overflow-hidden relative print:hidden">
            {/* Decorative background elements */}
            <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
              <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] bg-blue-900/20 blur-[100px] rounded-full"></div>
              <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] bg-emerald-900/20 blur-[100px] rounded-full"></div>
            </div>

            <div className="p-6 md:p-8 relative z-10">
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h2 className="text-xl font-bold text-white flex items-center">
                    <ShieldCheck className="w-6 h-6 text-blue-400 mr-2" />
                    Immutable Audit Ledger
                  </h2>
                  <p className="text-slate-400 text-sm mt-1 font-mono">Network: IATA ONE Record (Simulated)</p>
                </div>
                <div className="text-right">
                  <div className="text-xs text-slate-500 uppercase tracking-wider font-bold mb-1">Smart Contract</div>
                  <div className="font-mono text-sm text-blue-400 bg-blue-900/30 px-3 py-1 rounded border border-blue-800/50">
                    {booking.id.substring(0, 16)}...
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                {booking.events.map((event, index) => {
                  const isLatest = index === booking.events.length - 1;
                  
                  // Determine icon and colors based on action
                  let Icon = FileText;
                  let colorClass = "text-blue-400";
                  let bgClass = "bg-blue-900/30 border-blue-800/50";
                  let glowClass = "shadow-[0_0_15px_rgba(96,165,250,0.3)]";
                  
                  if (event.action.includes('Confirmed')) {
                    Icon = CheckCircle2;
                    colorClass = "text-emerald-400";
                    bgClass = "bg-emerald-900/30 border-emerald-800/50";
                    glowClass = "shadow-[0_0_15px_rgba(52,211,153,0.3)]";
                  } else if (event.action.includes('Cancelled') || event.action.includes('Rejected')) {
                    Icon = XCircle;
                    colorClass = "text-rose-400";
                    bgClass = "bg-rose-900/30 border-rose-800/50";
                    glowClass = "shadow-[0_0_15px_rgba(251,113,133,0.3)]";
                  } else if (event.action.includes('Proposed') || event.action.includes('Modified')) {
                    Icon = Edit;
                    colorClass = "text-amber-400";
                    bgClass = "bg-amber-900/30 border-amber-800/50";
                    glowClass = "shadow-[0_0_15px_rgba(251,191,36,0.3)]";
                  } else if (event.action.includes('Requested')) {
                    Icon = PlaneTakeoff;
                    colorClass = "text-indigo-400";
                    bgClass = "bg-indigo-900/30 border-indigo-800/50";
                    glowClass = "shadow-[0_0_15px_rgba(129,140,248,0.3)]";
                  }

                  return (
                    <div key={index} className="relative pl-8 md:pl-0">
                      {/* Timeline line */}
                      {!isLatest && (
                        <div className="absolute left-[15px] md:left-[23px] top-10 bottom-[-24px] w-0.5 bg-slate-800 z-0"></div>
                      )}
                      
                      <div className={`relative z-10 flex flex-col md:flex-row gap-4 md:gap-6 items-start md:items-center p-4 rounded-xl border ${bgClass} backdrop-blur-sm ${isLatest ? glowClass : ''}`}>
                        
                        {/* Icon */}
                        <div className={`hidden md:flex w-12 h-12 rounded-full items-center justify-center border ${bgClass} ${colorClass} shrink-0 bg-[#0a0f1a]`}>
                          <Icon className="w-5 h-5" />
                        </div>

                        {/* Mobile Icon (absolute) */}
                        <div className={`md:hidden absolute left-0 top-6 w-8 h-8 rounded-full flex items-center justify-center border ${bgClass} ${colorClass} bg-[#0a0f1a] -translate-x-1/2`}>
                          <Icon className="w-4 h-4" />
                        </div>

                        {/* Content */}
                        <div className="flex-1 w-full">
                          <div className="flex flex-col md:flex-row md:items-center justify-between mb-2 gap-2">
                            <div className="flex items-center gap-2">
                              <span className={`font-bold text-lg ${colorClass}`}>{event.action}</span>
                              <span className={`text-xs px-2 py-0.5 rounded border ${
                                event.actor === 'Forwarder' 
                                  ? 'bg-indigo-900/40 border-indigo-700/50 text-indigo-300' 
                                  : 'bg-fuchsia-900/40 border-fuchsia-700/50 text-fuchsia-300'
                              }`}>
                                {event.actor}
                              </span>
                            </div>
                            <div className="text-slate-400 text-sm font-mono flex items-center">
                              <Clock className="w-3.5 h-3.5 mr-1" />
                              {new Date(event.timestamp).toLocaleString()}
                            </div>
                          </div>
                          
                          <p className="text-slate-300 text-sm mb-3">{event.details}</p>
                          
                          {/* Blockchain Metadata Footer */}
                          <div className="flex flex-wrap items-center gap-4 pt-3 border-t border-slate-800/50 text-xs font-mono text-slate-500">
                            <div className="flex items-center">
                              <LinkIcon className="w-3 h-3 mr-1" />
                              Tx: 0x{Math.random().toString(16).substring(2, 10)}...{Math.random().toString(16).substring(2, 6)}
                            </div>
                            <div>
                              Block: #{Math.floor(Math.random() * 1000000) + 8000000}
                            </div>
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
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  let color = 'bg-slate-100 text-slate-800';
  let icon = null;

  switch (status) {
    case 'KK':
      color = 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20';
      icon = <CheckCircle2 className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'DRAFT':
      color = 'bg-slate-100 text-slate-700 ring-1 ring-slate-500/20';
      icon = <Clock className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'NN':
      color = 'bg-blue-50 text-blue-700 ring-1 ring-blue-600/20';
      icon = <FileText className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'PENDING_USER':
      color = 'bg-amber-50 text-amber-700 ring-1 ring-amber-600/20';
      icon = <AlertTriangle className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'XX':
      color = 'bg-rose-50 text-rose-700 ring-1 ring-rose-600/20';
      icon = <AlertTriangle className="w-3.5 h-3.5 mr-1" />;
      break;
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${color}`}>
      {icon}
      {status.replace('_', ' ')}
    </span>
  );
}
