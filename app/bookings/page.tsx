'use client';

import React, { useState } from 'react';
import { Search, Filter, Download, Plus, FileText, MoreHorizontal, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

const mockBookings = [
  { id: '1', awb: '020-12345675', origin: 'FRA', dest: 'JFK', shipper: 'Global Logistics GmbH', consignee: 'NY Imports Inc', pieces: 12, weight: 450.5, volume: 2.1, status: 'CONFIRMED', date: '2026-03-15', flight: 'AC701' },
  { id: '2', awb: '020-98765432', origin: 'LHR', dest: 'DXB', shipper: 'FastFreight UK', consignee: 'Desert Trading LLC', pieces: 5, weight: 120.0, volume: 0.8, status: 'DRAFT', date: '2026-03-16', flight: 'AC702' },
  { id: '3', awb: '020-55554444', origin: 'HKG', dest: 'LAX', shipper: 'Asia Pacific Cargo', consignee: 'Pacific Rim Dist', pieces: 45, weight: 2100.0, volume: 12.5, status: 'AWB_ASSIGNED', date: '2026-03-15', flight: 'AC703' },
  { id: '4', awb: '020-11112222', origin: 'AMS', dest: 'ORD', shipper: 'EuroShip BV', consignee: 'Midwest Logistics', pieces: 8, weight: 340.2, volume: 1.5, status: 'FAILED', date: '2026-03-14', flight: 'AC704' },
  { id: '5', awb: '020-99998888', origin: 'SIN', dest: 'SYD', shipper: 'Lion City Express', consignee: 'Aussie Imports', pieces: 20, weight: 890.0, volume: 4.2, status: 'CONFIRMED', date: '2026-03-17', flight: 'AC705' },
  { id: '6', awb: '020-33337777', origin: 'FRA', dest: 'ORD', shipper: 'AutoParts GmbH', consignee: 'US Auto Assembly', pieces: 2, weight: 1500.0, volume: 8.0, status: 'CONFIRMED', date: '2026-03-15', flight: 'AC706' },
  { id: '7', awb: '020-44446666', origin: 'NRT', dest: 'FRA', shipper: 'TechCorp Japan', consignee: 'EuroTech Dist', pieces: 150, weight: 3200.0, volume: 18.5, status: 'AWB_ASSIGNED', date: '2026-03-18', flight: 'AC707' },
];

export default function BookingsPage() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('ALL');

  const filteredBookings = mockBookings.filter(b => {
    const matchesSearch = b.awb.includes(searchTerm) || b.shipper.toLowerCase().includes(searchTerm.toLowerCase()) || b.origin.includes(searchTerm.toUpperCase()) || b.dest.includes(searchTerm.toUpperCase());
    const matchesStatus = statusFilter === 'ALL' || b.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Bookings Management</h1>
          <p className="text-slate-500 text-sm mt-1">Manage airway bills, shipments, and cargo records.</p>
        </div>
        
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors">
            <Download className="w-4 h-4 mr-2 text-slate-500" />
            Export
          </button>
          <button className="flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-blue-700 shadow-sm transition-colors">
            <Plus className="w-4 h-4 mr-2" />
            Create Booking
          </button>
        </div>
      </div>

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
                <option value="CONFIRMED">Confirmed</option>
                <option value="DRAFT">Draft</option>
                <option value="AWB_ASSIGNED">AWB Assigned</option>
                <option value="FAILED">Failed</option>
              </select>
            </div>
          </div>
        </div>

        {/* Data Grid */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">AWB Number</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Routing</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Flight / Date</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Shipper / Consignee</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Pcs / Wt / Vol</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
                <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredBookings.map((booking) => (
                <tr key={booking.id} className="hover:bg-slate-50 transition-colors group">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <FileText className="w-4 h-4 text-slate-400 mr-2" />
                      <span className="font-mono text-sm font-bold text-blue-600 hover:underline cursor-pointer">{booking.awb}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center text-sm">
                      <span className="font-bold text-slate-800">{booking.origin}</span>
                      <span className="mx-2 text-slate-400">→</span>
                      <span className="font-bold text-slate-800">{booking.dest}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-mono font-medium text-slate-900">{booking.flight}</div>
                    <div className="text-xs text-slate-500">{booking.date}</div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-medium text-slate-900 truncate max-w-[200px]">{booking.shipper}</div>
                    <div className="text-xs text-slate-500 truncate max-w-[200px]">{booking.consignee}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="text-sm font-mono font-medium text-slate-900">{booking.pieces} pcs</div>
                    <div className="text-xs font-mono text-slate-500">{booking.weight} kg / {booking.volume} m³</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={booking.status} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-slate-400 hover:text-slate-600 opacity-0 group-hover:opacity-100 transition-opacity">
                      <MoreHorizontal className="w-5 h-5" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredBookings.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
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
    </>
  );
}

function StatusBadge({ status }: { status: string }) {
  let color = 'bg-slate-100 text-slate-800';
  let icon = null;

  switch (status) {
    case 'CONFIRMED':
      color = 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20';
      icon = <CheckCircle2 className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'DRAFT':
      color = 'bg-slate-100 text-slate-700 ring-1 ring-slate-500/20';
      icon = <Clock className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'AWB_ASSIGNED':
      color = 'bg-blue-50 text-blue-700 ring-1 ring-blue-600/20';
      icon = <FileText className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'FAILED':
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
