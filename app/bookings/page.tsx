'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search, Filter, Download, Plus, FileText, MoreHorizontal, CheckCircle2, Clock, AlertTriangle, Edit, Eye, X, Plane, Package, Calendar, ChevronDown, ChevronUp, Network } from 'lucide-react';
import { useBooking, Booking } from '@/components/context/BookingContext';
import { EAWBFlowchart } from '@/components/cargo/EAWBFlowchart';

export default function BookingsPage() {
  const router = useRouter();
  const { bookings, userAcceptChanges, cancelBooking } = useBooking();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');
  const [reviewBooking, setReviewBooking] = useState<Booking | null>(null);
  const [activeTab, setActiveTab] = useState('current');
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set());

  const toggleRow = (id: string) => {
    setExpandedRows(prev => {
      const newSet = new Set(prev);
      if (newSet.has(id)) {
        newSet.delete(id);
      } else {
        newSet.add(id);
      }
      return newSet;
    });
  };

  const filteredBookings = bookings.filter(b => {
    const matchesSearch = b.awb.includes(searchTerm) || 
                          b.data.shipperName.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          b.data.origin.includes(searchTerm.toUpperCase()) || 
                          b.data.dest.includes(searchTerm.toUpperCase());
    const matchesStatus = statusFilter === 'ALL' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleCreateBooking = () => {
    router.push('/bookings/new');
  };

  const handleContinueDraft = (awb: string) => {
    router.push(`/bookings/new?draftAwb=${awb}`);
  };

  return (
    <>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Bookings Management</h1>
          <p className="text-slate-500 text-sm mt-1">Manage airway bills, shipments, and cargo records.</p>
        </div>
        
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors">
            <Download className="w-4 h-4 mr-2 text-slate-500" />
            Export
          </button>
          <button 
            onClick={handleCreateBooking}
            className="flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-blue-700 shadow-sm transition-colors"
          >
            <Plus className="w-4 h-4 mr-2" />
            Create Booking
          </button>
        </div>
      </div>

      {/* Submenu Tabs (CHAMP Cargospot Style) */}
      <div className="border-b border-slate-200 mb-6">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('current')}
            className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm flex items-center ${
              activeTab === 'current'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            <FileText className="w-4 h-4 mr-2" />
            Current Bookings
          </button>
          <button
            onClick={() => setActiveTab('availability')}
            className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm flex items-center ${
              activeTab === 'availability'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            <Plane className="w-4 h-4 mr-2" />
            Flight Availability
          </button>
          <button
            onClick={() => setActiveTab('allotments')}
            className={`whitespace-nowrap pb-4 px-1 border-b-2 font-medium text-sm flex items-center ${
              activeTab === 'allotments'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            <Package className="w-4 h-4 mr-2" />
            My Allotments
          </button>
        </nav>
      </div>

      {activeTab === 'current' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          {/* Toolbar */}
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row justify-between items-center gap-4 bg-slate-50/50">
          <div className="relative w-full sm:w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search size={16} className="text-slate-400" />
            </div>
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
              placeholder="Search AWB, Shipper, Origin, Dest..."
            />
          </div>
          
          <div className="flex items-center space-x-3 w-full sm:w-auto">
            <div className="flex items-center space-x-2">
              <Filter size={16} className="text-slate-400" />
              <select 
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="block w-full pl-3 pr-10 py-2 text-sm border border-slate-300 rounded-md focus:outline-none focus:ring-blue-500 focus:border-blue-500 bg-white"
              >
                <option value="ALL">All Statuses</option>
                <option value="DRAFT">Draft</option>
                <option value="NN">Requested (NN)</option>
                <option value="FMA">Acknowledged (FMA)</option>
                <option value="FNA">Error (FNA)</option>
                <option value="FOH">Freight on Hand (FOH)</option>
                <option value="RCS">Ready for Carriage (RCS)</option>
                <option value="PENDING_USER">Pending User</option>
                <option value="KK">Confirmed (KK)</option>
                <option value="XX">Cancelled (XX)</option>
              </select>
            </div>
          </div>
        </div>

        {/* Data Grid */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="w-10 px-4 py-3"></th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">AWB Number</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Routing</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Flight / Date</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Shipper / Consignee</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Pcs / Wt</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredBookings.map((booking) => (
                <React.Fragment key={booking.id}>
                  <tr className="hover:bg-slate-50 transition-colors group">
                    <td className="px-4 py-4 whitespace-nowrap">
                      <button 
                        onClick={() => toggleRow(booking.id)}
                        className={`p-1.5 rounded-md transition-colors ${expandedRows.has(booking.id) ? 'bg-blue-100 text-blue-600' : 'hover:bg-slate-200 text-slate-500'}`}
                        title="View Booking Stages Diagram"
                      >
                        <Network size={18} />
                      </button>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                      <FileText className="w-4 h-4 text-slate-400 mr-2" />
                      <button 
                        onClick={() => router.push(`/bookings/${booking.awb}`)}
                        className="font-mono text-sm font-bold text-blue-600 hover:text-blue-800 hover:underline cursor-pointer"
                      >
                        {booking.awb}
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm">
                      <span className="font-bold text-slate-800">{booking.data.origin}</span>
                      <span className="mx-2 text-slate-400">→</span>
                      <span className="font-bold text-slate-800">{booking.data.dest}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-mono font-medium text-slate-900">{booking.data.flight}</div>
                    <div className="text-xs text-slate-500">{booking.data.date}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-slate-900 truncate max-w-[200px]">{booking.data.shipperName}</div>
                    <div className="text-xs text-slate-500 truncate max-w-[200px]">{booking.data.consigneeName}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="text-sm font-mono font-medium text-slate-900">{booking.data.pieces} pcs</div>
                    <div className="text-xs font-mono text-slate-500">{booking.data.weight} kg</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={booking.status} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    {booking.status === 'DRAFT' && (
                      <button 
                        onClick={() => handleContinueDraft(booking.awb)}
                        className="text-indigo-600 hover:text-indigo-900 flex items-center justify-end w-full"
                      >
                        <Edit className="w-4 h-4 mr-1" /> Continue
                      </button>
                    )}
                    {booking.status === 'PENDING_USER' && (
                      <button 
                        onClick={() => setReviewBooking(booking)}
                        className="text-amber-600 hover:text-amber-900 flex items-center justify-end w-full"
                      >
                        <Eye className="w-4 h-4 mr-1" /> Review Changes
                      </button>
                    )}
                  </td>
                </tr>
                {expandedRows.has(booking.id) && (
                  <tr>
                    <td colSpan={8} className="p-0 border-b border-slate-200 bg-slate-50/80">
                      <div className="p-6 border-t border-slate-200">
                        <EAWBFlowchart currentStatus={booking.status} booking={booking} />
                      </div>
                    </td>
                  </tr>
                )}
                </React.Fragment>
              ))}
              {filteredBookings.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-6 py-12 text-center text-slate-500">
                    No bookings found matching your criteria.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="px-6 py-4 border-t border-slate-200 bg-slate-50 flex items-center justify-between">
          <span className="text-sm text-slate-500">Showing <span className="font-medium text-slate-900">{filteredBookings.length}</span> results</span>
          <div className="flex space-x-2">
            <button className="px-3 py-1 border border-slate-300 rounded text-sm font-medium text-slate-600 bg-white hover:bg-slate-50 disabled:opacity-50" disabled>Previous</button>
            <button className="px-3 py-1 border border-slate-300 rounded text-sm font-medium text-slate-600 bg-white hover:bg-slate-50">Next</button>
          </div>
        </div>
      </div>
      )}

      {activeTab === 'availability' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <h2 className="text-lg font-bold text-slate-900 mb-4">Search Flight Availability</h2>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Origin</label>
              <input type="text" placeholder="e.g. LHR" className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Destination</label>
              <input type="text" placeholder="e.g. JFK" className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm" />
            </div>
            <div>
              <label className="block text-xs font-medium text-slate-500 mb-1">Date</label>
              <input type="date" className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-blue-500 focus:border-blue-500 text-sm" />
            </div>
            <div className="flex items-end">
              <button className="w-full px-4 py-2 bg-slate-800 text-white rounded-md text-sm font-medium hover:bg-slate-900 transition-colors">
                Search Flights
              </button>
            </div>
          </div>
          
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50 border-b border-slate-200">
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Flight</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Routing</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Dep / Arr</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase">Aircraft</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-right">Avail Wt (kg)</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-right">Avail Vol (m³)</th>
                  <th className="px-4 py-3 text-xs font-semibold text-slate-500 uppercase text-center">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-sm font-mono font-bold text-slate-900">AC-101</td>
                  <td className="px-4 py-3 text-sm text-slate-600">LHR → JFK</td>
                  <td className="px-4 py-3 text-sm text-slate-600">08:00 / 11:30</td>
                  <td className="px-4 py-3 text-sm text-slate-600">B777-F</td>
                  <td className="px-4 py-3 text-sm font-mono text-right text-emerald-600 font-medium">12,500</td>
                  <td className="px-4 py-3 text-sm font-mono text-right text-emerald-600 font-medium">45.2</td>
                  <td className="px-4 py-3 text-center"><span className="px-2 py-1 bg-emerald-100 text-emerald-700 text-xs font-bold rounded">OPEN</span></td>
                </tr>
                <tr className="hover:bg-slate-50">
                  <td className="px-4 py-3 text-sm font-mono font-bold text-slate-900">AC-103</td>
                  <td className="px-4 py-3 text-sm text-slate-600">LHR → JFK</td>
                  <td className="px-4 py-3 text-sm text-slate-600">14:00 / 17:30</td>
                  <td className="px-4 py-3 text-sm text-slate-600">B747-8F</td>
                  <td className="px-4 py-3 text-sm font-mono text-right text-rose-600 font-medium">0</td>
                  <td className="px-4 py-3 text-sm font-mono text-right text-rose-600 font-medium">0.0</td>
                  <td className="px-4 py-3 text-center"><span className="px-2 py-1 bg-rose-100 text-rose-700 text-xs font-bold rounded">WAITLIST</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      )}

      {activeTab === 'allotments' && (
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold text-slate-900">My Guaranteed Allotments</h2>
            <button className="text-sm text-blue-600 hover:underline font-medium">Request New Allotment</button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="border border-slate-200 rounded-lg p-5 hover:border-blue-300 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">LHR → JFK (Weekly)</h3>
                  <p className="text-sm text-slate-500">Contract: #ALLOT-2026-A1</p>
                </div>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded">ACTIVE</span>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Guaranteed Weight:</span>
                  <span className="font-mono font-medium text-slate-900">2,000 kg</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Guaranteed Volume:</span>
                  <span className="font-mono font-medium text-slate-900">12.0 m³</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Valid Days:</span>
                  <span className="text-slate-900">Mon, Wed, Fri</span>
                </div>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 mb-1">
                <div className="bg-blue-500 h-2 rounded-full" style={{ width: '45%' }}></div>
              </div>
              <p className="text-xs text-slate-500 text-right">45% utilized this week</p>
            </div>

            <div className="border border-slate-200 rounded-lg p-5 hover:border-blue-300 transition-colors">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="font-bold text-slate-900 text-lg">FRA → ORD (Weekly)</h3>
                  <p className="text-sm text-slate-500">Contract: #ALLOT-2026-B2</p>
                </div>
                <span className="px-2 py-1 bg-blue-100 text-blue-700 text-xs font-bold rounded">ACTIVE</span>
              </div>
              <div className="space-y-2 mb-4">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Guaranteed Weight:</span>
                  <span className="font-mono font-medium text-slate-900">5,000 kg</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Guaranteed Volume:</span>
                  <span className="font-mono font-medium text-slate-900">25.0 m³</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">Valid Days:</span>
                  <span className="text-slate-900">Tue, Thu</span>
                </div>
              </div>
              <div className="w-full bg-slate-100 rounded-full h-2 mb-1">
                <div className="bg-emerald-500 h-2 rounded-full" style={{ width: '85%' }}></div>
              </div>
              <p className="text-xs text-slate-500 text-right">85% utilized this week</p>
            </div>
          </div>
        </div>
      )}

      {/* Review Changes Modal */}
      {reviewBooking && reviewBooking.originalData && (
        <div className="fixed inset-0 bg-slate-900/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden">
            <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
              <div>
                <h2 className="text-xl font-bold text-slate-900 flex items-center">
                  <AlertTriangle className="w-5 h-5 text-amber-500 mr-2" />
                  Review Agent Modifications
                </h2>
                <p className="text-sm text-slate-500 mt-1">The airline agent has proposed changes to AWB {reviewBooking.awb}.</p>
              </div>
              <button onClick={() => setReviewBooking(null)} className="text-slate-400 hover:text-slate-600">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto p-6">
              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4 text-sm font-medium text-slate-500 border-b border-slate-200 pb-2">
                  <div>Your Original Request</div>
                  <div>Agent&apos;s Proposed Changes</div>
                </div>
                
                {Object.keys(reviewBooking.data).map((key) => {
                  const origVal = (reviewBooking.originalData as any)[key];
                  const newVal = (reviewBooking.data as any)[key];
                  const isChanged = origVal !== newVal;
                  
                  if (!isChanged) return null;
                  
                  return (
                    <div key={key} className="grid grid-cols-2 gap-4 py-3 border-b border-slate-100">
                      <div className="bg-rose-50 text-rose-800 p-3 rounded-lg border border-rose-100">
                        <span className="block text-xs font-bold text-rose-600 uppercase mb-1">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                        <span className="font-mono">{String(origVal)}</span>
                      </div>
                      <div className="bg-emerald-50 text-emerald-800 p-3 rounded-lg border border-emerald-100">
                        <span className="block text-xs font-bold text-emerald-600 uppercase mb-1">{key.replace(/([A-Z])/g, ' $1').trim()}</span>
                        <span className="font-mono">{String(newVal)}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            
            <div className="p-6 border-t border-slate-200 bg-slate-50 flex justify-end space-x-3">
              <button 
                onClick={() => setReviewBooking(null)}
                className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => {
                  cancelBooking(reviewBooking.id);
                  setReviewBooking(null);
                }}
                className="px-4 py-2 bg-rose-100 text-rose-700 rounded-lg text-sm font-medium hover:bg-rose-200 transition-colors"
              >
                Reject & Cancel Booking
              </button>
              <button 
                onClick={() => {
                  userAcceptChanges(reviewBooking.id);
                  setReviewBooking(null);
                }}
                className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm"
              >
                Accept Changes & Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </>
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
    case 'RCS':
      color = 'bg-emerald-100 text-emerald-800 ring-1 ring-emerald-600/30';
      icon = <CheckCircle2 className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'FMA':
      color = 'bg-teal-50 text-teal-700 ring-1 ring-teal-600/20';
      icon = <CheckCircle2 className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'FOH':
      color = 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-600/20';
      icon = <Package className="w-3.5 h-3.5 mr-1" />;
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
    case 'FNA':
      color = 'bg-rose-100 text-rose-800 ring-1 ring-rose-600/30';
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
