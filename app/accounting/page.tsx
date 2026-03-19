'use client';

import React, { useState } from 'react';
import { useBooking } from '@/components/context/BookingContext';
import { DollarSign, Search, Filter, Download, FileText, CheckCircle2, AlertTriangle, Clock } from 'lucide-react';
import Link from 'next/link';

export default function AccountingPage() {
  const { bookings } = useBooking();
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // Filter bookings that have accounting data
  const accountingRecords = bookings.filter(b => 
    b.data.totalAmount !== undefined && b.data.totalAmount !== null
  );

  const filteredRecords = accountingRecords.filter(record => {
    const matchesSearch = 
      record.awb.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (record.data.shipperName || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (record.data.consigneeName || '').toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || record.data.accountingStatus === statusFilter;
    
    return matchesSearch && matchesStatus;
  });

  const totalRevenue = accountingRecords.reduce((sum, record) => sum + parseFloat(record.data.totalAmount?.toString() || '0'), 0);
  const pendingAmount = accountingRecords
    .filter(r => r.data.accountingStatus === 'Pending' || r.data.accountingStatus === 'Invoiced')
    .reduce((sum, record) => sum + parseFloat(record.data.totalAmount?.toString() || '0'), 0);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center">
            <DollarSign className="w-6 h-6 mr-2 text-emerald-600" />
            Accounting & Invoicing
          </h1>
          <p className="text-slate-500 mt-1">Manage billing, invoices, and payments for all bookings.</p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors flex items-center">
            <Download className="w-4 h-4 mr-2" />
            Export Report
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Total Revenue</h3>
            <div className="p-2 bg-emerald-50 rounded-lg">
              <DollarSign className="w-5 h-5 text-emerald-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-900">${totalRevenue.toFixed(2)}</div>
          <p className="text-sm text-emerald-600 mt-2 flex items-center font-medium">
            <CheckCircle2 className="w-4 h-4 mr-1" /> All time
          </p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Pending / Invoiced</h3>
            <div className="p-2 bg-blue-50 rounded-lg">
              <Clock className="w-5 h-5 text-blue-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-900">${pendingAmount.toFixed(2)}</div>
          <p className="text-sm text-slate-500 mt-2">Awaiting payment</p>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-medium text-slate-500 uppercase tracking-wider">Overdue</h3>
            <div className="p-2 bg-rose-50 rounded-lg">
              <AlertTriangle className="w-5 h-5 text-rose-600" />
            </div>
          </div>
          <div className="text-3xl font-bold text-slate-900">
            ${accountingRecords
              .filter(r => r.data.accountingStatus === 'Overdue')
              .reduce((sum, record) => sum + parseFloat(record.data.totalAmount?.toString() || '0'), 0)
              .toFixed(2)}
          </div>
          <p className="text-sm text-rose-600 mt-2 font-medium">Requires attention</p>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-50">
          <div className="relative w-full sm:w-96">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 w-4 h-4" />
            <input
              type="text"
              placeholder="Search by AWB, Shipper, or Consignee..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div className="flex items-center gap-2 w-full sm:w-auto">
            <Filter className="w-4 h-4 text-slate-400" />
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="bg-white border border-slate-200 rounded-lg text-sm px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="All">All Statuses</option>
              <option value="Pending">Pending</option>
              <option value="Invoiced">Invoiced</option>
              <option value="Paid">Paid</option>
              <option value="Overdue">Overdue</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-500 border-b border-slate-200">
              <tr>
                <th className="px-6 py-4 font-medium">AWB Number</th>
                <th className="px-6 py-4 font-medium">Date</th>
                <th className="px-6 py-4 font-medium">Shipper</th>
                <th className="px-6 py-4 font-medium">Chargeable Wt.</th>
                <th className="px-6 py-4 font-medium">Amount</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredRecords.length > 0 ? (
                filteredRecords.map((record) => (
                  <tr key={record.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4">
                      <Link href={`/bookings/${record.awb}`} className="font-mono font-medium text-blue-600 hover:underline">
                        {record.awb}
                      </Link>
                    </td>
                    <td className="px-6 py-4 text-slate-600">{record.data.date || '—'}</td>
                    <td className="px-6 py-4 text-slate-900 font-medium truncate max-w-[200px]">
                      {record.data.shipperName || '—'}
                    </td>
                    <td className="px-6 py-4 text-slate-600 font-mono">
                      {record.data.chargeableWeight || '—'} kg
                    </td>
                    <td className="px-6 py-4 font-bold text-slate-900">
                      ${parseFloat(record.data.totalAmount?.toString() || '0').toFixed(2)}
                    </td>
                    <td className="px-6 py-4">
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        record.data.accountingStatus === 'Paid' ? 'bg-emerald-100 text-emerald-800' :
                        record.data.accountingStatus === 'Invoiced' ? 'bg-blue-100 text-blue-800' :
                        record.data.accountingStatus === 'Overdue' ? 'bg-rose-100 text-rose-800' :
                        'bg-amber-100 text-amber-800'
                      }`}>
                        {record.data.accountingStatus || 'Pending'}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors" title="Generate Invoice">
                        <FileText className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                    <DollarSign className="w-12 h-12 text-slate-300 mx-auto mb-3" />
                    <p className="text-lg font-medium text-slate-900">No accounting records found</p>
                    <p className="text-sm mt-1">Try adjusting your search or filters.</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
