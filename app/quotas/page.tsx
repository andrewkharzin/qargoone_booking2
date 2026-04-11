'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useQuota, Agreement } from '@/components/context/QuotaContext';
import { Briefcase, Plus, Filter, Search, MoreVertical, ArrowRight, CheckCircle2, AlertTriangle, Clock, XCircle } from 'lucide-react';

export default function QuotasDashboard() {
  const { agreements } = useQuota();
  const [searchTerm, setSearchTerm] = useState('');

  const filteredAgreements = agreements.filter(a => 
    a.agreementNumber.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.carrierId.toLowerCase().includes(searchTerm.toLowerCase()) ||
    a.agentId.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusBadge = (status: Agreement['status']) => {
    switch (status) {
      case 'ACTIVE':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800"><CheckCircle2 className="w-3 h-3 mr-1" /> Active</span>;
      case 'DRAFT':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800"><Clock className="w-3 h-3 mr-1" /> Draft</span>;
      case 'SUSPENDED':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-amber-100 text-amber-800"><AlertTriangle className="w-3 h-3 mr-1" /> Suspended</span>;
      case 'TERMINATED':
      case 'EXPIRED':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-100 text-rose-800"><XCircle className="w-3 h-3 mr-1" /> {status}</span>;
      default:
        return null;
    }
  };

  const getTypeBadge = (type: Agreement['agreementType']) => {
    switch (type) {
      case 'BLOCK_SPACE':
        return <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-blue-50 text-blue-700 border border-blue-200">Block Space</span>;
      case 'PIVOT_WEIGHT':
        return <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-indigo-50 text-indigo-700 border border-indigo-200">Pivot Weight</span>;
      case 'EQUALIZATION':
        return <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-purple-50 text-purple-700 border border-purple-200">Equalization</span>;
      case 'CHARTER':
        return <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-fuchsia-50 text-fuchsia-700 border border-fuchsia-200">Charter</span>;
      case 'SPOT':
        return <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-slate-50 text-slate-700 border border-slate-200">Spot</span>;
      default:
        return null;
    }
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 flex items-center">
            <Briefcase className="w-6 h-6 mr-2 text-blue-600" />
            Quotas & Agreements
          </h1>
          <p className="text-sm text-slate-500 mt-1">Manage block space, pivot weight, and spot agreements.</p>
        </div>
        <Link 
          href="/quotas/new" 
          className="inline-flex items-center justify-center px-4 py-2 bg-blue-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-blue-700 shadow-sm transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          New Agreement
        </Link>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Total Active Agreements</div>
          <div className="text-2xl font-bold text-slate-900">{agreements.filter(a => a.status === 'ACTIVE').length}</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Total Allocated Weight</div>
          <div className="text-2xl font-bold text-slate-900">
            {(agreements.reduce((sum, a) => sum + (a.allocatedWeightKg || 0), 0) / 1000).toFixed(1)} <span className="text-sm font-medium text-slate-500">tons</span>
          </div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Agreements Expiring Soon</div>
          <div className="text-2xl font-bold text-amber-600">0</div>
        </div>
        <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
          <div className="text-sm font-medium text-slate-500 mb-1">Total Deadfreight (MTD)</div>
          <div className="text-2xl font-bold text-rose-600">$2,500</div>
        </div>
      </div>

      {/* Filters and Search */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <Search className="h-4 w-4 text-slate-400" />
          </div>
          <input
            type="text"
            placeholder="Search by agreement number, carrier, or agent..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-lg leading-5 bg-white placeholder-slate-500 focus:outline-none focus:placeholder-slate-400 focus:ring-1 focus:ring-blue-500 focus:border-blue-500 sm:text-sm"
          />
        </div>
        <button className="inline-flex items-center px-4 py-2 border border-slate-300 rounded-lg shadow-sm text-sm font-medium text-slate-700 bg-white hover:bg-slate-50">
          <Filter className="h-4 w-4 mr-2 text-slate-500" />
          Filters
        </button>
      </div>

      {/* Agreements Table */}
      <div className="bg-white shadow-sm border border-slate-200 rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Agreement</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Type</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Route</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Period</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Allocation</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {filteredAgreements.length > 0 ? (
                filteredAgreements.map((agreement) => (
                  <tr key={agreement.id} className="hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div>
                          <Link href={`/quotas/${agreement.id}`} className="text-sm font-medium text-blue-600 hover:text-blue-900">
                            {agreement.agreementNumber}
                          </Link>
                          <div className="text-xs text-slate-500 mt-0.5">
                            {agreement.carrierId} &bull; {agreement.agentId}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getTypeBadge(agreement.agreementType)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center text-sm text-slate-900 font-medium">
                        {agreement.originStation}
                        <ArrowRight className="w-3 h-3 mx-1 text-slate-400" />
                        {agreement.destinationStation}
                      </div>
                      {agreement.flightNumber && (
                        <div className="text-xs text-slate-500 mt-0.5">{agreement.flightNumber}</div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm text-slate-900">
                        {new Date(agreement.effectiveDate).toLocaleDateString()} - {new Date(agreement.terminationDate).toLocaleDateString()}
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5 capitalize">
                        {agreement.periodType.toLowerCase()}ly Aggregation
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="text-sm font-medium text-slate-900">
                        {agreement.allocatedWeightKg.toLocaleString()} kg
                      </div>
                      {agreement.pivotWeightPerUldKg && (
                        <div className="text-xs text-slate-500 mt-0.5">
                          Pivot: {agreement.pivotWeightPerUldKg.toLocaleString()} kg/ULD
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      {getStatusBadge(agreement.status)}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                      <Link href={`/quotas/${agreement.id}`} className="text-slate-400 hover:text-blue-600">
                        <MoreVertical className="w-5 h-5" />
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="px-6 py-10 text-center text-slate-500">
                    No agreements found matching your search.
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
