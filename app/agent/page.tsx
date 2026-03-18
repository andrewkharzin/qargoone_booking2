'use client';

import React, { useState } from 'react';
import { Search, Filter, CheckCircle2, XCircle, Edit, FileText, AlertTriangle, Clock } from 'lucide-react';
import { useBooking, BookingData } from '@/components/context/BookingContext';

export default function AgentPortalPage() {
  const { bookings, agentProposeChanges, agentConfirmBooking, cancelBooking } = useBooking();
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBooking, setSelectedBooking] = useState<string | null>(null);
  const [editData, setEditData] = useState<BookingData | null>(null);

  // Agent mainly sees NN (Requested) or PENDING_USER (Waiting for user)
  const pendingBookings = bookings.filter(b => 
    (b.status === 'NN' || b.status === 'PENDING_USER') &&
    (b.awb.includes(searchTerm) || b.data.shipperName.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const handleSelectBooking = (id: string) => {
    setSelectedBooking(id);
    const booking = bookings.find(b => b.id === id);
    if (booking) {
      setEditData(booking.data);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    if (!editData) return;
    const { name, value } = e.target;
    setEditData({ ...editData, [name]: value });
  };

  const handleProposeChanges = () => {
    if (selectedBooking && editData) {
      agentProposeChanges(selectedBooking, editData);
      setSelectedBooking(null);
      setEditData(null);
    }
  };

  const handleConfirm = (id: string) => {
    agentConfirmBooking(id);
    if (selectedBooking === id) {
      setSelectedBooking(null);
      setEditData(null);
    }
  };

  const handleReject = (id: string) => {
    cancelBooking(id);
    if (selectedBooking === id) {
      setSelectedBooking(null);
      setEditData(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Airline Agent Portal</h1>
          <p className="text-slate-500 text-sm mt-1">Review, modify, and confirm booking requests from forwarders.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: List of Requests */}
        <div className="lg:col-span-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-[calc(100vh-12rem)]">
          <div className="p-4 border-b border-slate-200 bg-slate-50">
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <Search size={16} className="text-slate-400" />
              </div>
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-white placeholder-slate-500 focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
                placeholder="Search requests..."
              />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-2">
            {pendingBookings.length === 0 ? (
              <div className="p-8 text-center text-slate-500">
                <CheckCircle2 className="w-12 h-12 mx-auto text-slate-300 mb-3" />
                <p>No pending requests.</p>
              </div>
            ) : (
              pendingBookings.map(booking => (
                <div 
                  key={booking.id}
                  onClick={() => handleSelectBooking(booking.id)}
                  className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                    selectedBooking === booking.id 
                      ? 'bg-indigo-50 border-indigo-200 shadow-sm' 
                      : 'bg-white border-slate-200 hover:border-indigo-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className="font-mono font-bold text-indigo-700">{booking.awb}</span>
                    <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${
                      booking.status === 'NN' ? 'bg-blue-100 text-blue-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {booking.status}
                    </span>
                  </div>
                  <div className="text-sm font-medium text-slate-800">{booking.data.origin} → {booking.data.dest}</div>
                  <div className="text-xs text-slate-500 mt-1 truncate">{booking.data.shipperName.split('\n')[0]}</div>
                  <div className="text-xs text-slate-500 mt-1">{booking.data.pieces} pcs | {booking.data.weight} kg</div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Right Column: Details & Actions */}
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden h-[calc(100vh-12rem)] flex flex-col">
          {selectedBooking && editData ? (
            <>
              <div className="p-6 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                <div>
                  <h2 className="text-lg font-bold text-slate-900 flex items-center">
                    <FileText className="w-5 h-5 mr-2 text-indigo-600" />
                    Review Booking: {bookings.find(b => b.id === selectedBooking)?.awb}
                  </h2>
                  <p className="text-sm text-slate-500 mt-1">Review details and confirm or propose changes.</p>
                </div>
                <div className="flex space-x-2">
                  <button 
                    onClick={() => handleReject(selectedBooking)}
                    className="px-4 py-2 bg-white border border-rose-200 text-rose-600 rounded-lg text-sm font-medium hover:bg-rose-50 transition-colors flex items-center"
                  >
                    <XCircle className="w-4 h-4 mr-2" /> Reject (XX)
                  </button>
                  <button 
                    onClick={() => handleConfirm(selectedBooking)}
                    className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors flex items-center shadow-sm"
                  >
                    <CheckCircle2 className="w-4 h-4 mr-2" /> Confirm (KK)
                  </button>
                </div>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {bookings.find(b => b.id === selectedBooking)?.status === 'PENDING_USER' && (
                  <div className="mb-6 p-4 bg-amber-50 border border-amber-200 rounded-lg flex items-start">
                    <Clock className="w-5 h-5 text-amber-500 mr-3 mt-0.5" />
                    <div>
                      <h4 className="text-sm font-bold text-amber-800">Awaiting Forwarder Confirmation</h4>
                      <p className="text-sm text-amber-700 mt-1">You have proposed changes to this booking. Waiting for the forwarder to accept them.</p>
                    </div>
                  </div>
                )}

                <div className="space-y-6">
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">Flight & Routing</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Origin</label>
                        <input type="text" name="origin" value={editData.origin} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Destination</label>
                        <input type="text" name="dest" value={editData.dest} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Flight</label>
                        <input type="text" name="flight" value={editData.flight} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Date</label>
                        <input type="date" name="date" value={editData.date} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                      </div>
                    </div>
                  </div>

                  <div>
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">Cargo Details</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Pieces</label>
                        <input type="number" name="pieces" value={editData.pieces} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Weight (kg)</label>
                        <input type="number" name="weight" value={editData.weight} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                      </div>
                      <div className="col-span-2">
                        <label className="block text-xs font-medium text-slate-500 mb-1">Nature of Goods</label>
                        <input type="text" name="natureOfGoods" value={editData.natureOfGoods} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                      </div>
                    </div>
                  </div>
                  
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider mb-4 border-b border-slate-200 pb-2">Charges</h3>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Rate Class</label>
                        <input type="text" name="rateClass" value={editData.rateClass} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-500 mb-1">Rate/Charge</label>
                        <input type="number" name="rateCharge" value={editData.rateCharge} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded focus:ring-indigo-500 focus:border-indigo-500 text-sm" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="p-4 border-t border-slate-200 bg-slate-50 flex justify-end">
                <button 
                  onClick={handleProposeChanges}
                  className="px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center shadow-sm"
                >
                  <Edit className="w-4 h-4 mr-2" /> Send Correction to Forwarder
                </button>
              </div>
            </>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-500 p-8">
              <FileText className="w-16 h-16 text-slate-200 mb-4" />
              <h3 className="text-lg font-medium text-slate-900">No Booking Selected</h3>
              <p className="text-sm mt-1">Select a booking request from the list to review.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
