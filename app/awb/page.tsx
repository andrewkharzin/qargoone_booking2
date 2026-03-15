'use client';

import React, { useState } from 'react';
import { FileText, Plus, Search, Filter, Download, Printer, MoreVertical, CheckCircle2, Clock, AlertCircle } from 'lucide-react';
import { AWBForm } from '@/components/awb/AWBForm';

// Mock Data
const MOCK_AWBS = [
  { id: '125-12345675', origin: 'LHR', dest: 'JFK', pieces: 12, weight: 450, status: 'Ready for Carriage', date: '2026-03-15', shipper: 'Global Logistics Ltd', consignee: 'Tech Imports Inc' },
  { id: '125-98765432', origin: 'FRA', dest: 'DXB', pieces: 5, weight: 1200, status: 'In Transit', date: '2026-03-14', shipper: 'AutoParts GmbH', consignee: 'Desert Motors' },
  { id: '125-45678901', origin: 'HKG', dest: 'LAX', pieces: 45, weight: 3200, status: 'Delivered', date: '2026-03-12', shipper: 'Electronics Hub', consignee: 'West Coast Retail' },
  { id: '125-34567890', origin: 'SIN', dest: 'SYD', pieces: 2, weight: 85, status: 'Draft', date: '2026-03-16', shipper: 'Pharma Solutions', consignee: 'Aussie Health' },
  { id: '125-23456789', origin: 'AMS', dest: 'ORD', pieces: 8, weight: 650, status: 'Exception', date: '2026-03-15', shipper: 'Dutch Flowers', consignee: 'Chicago Florists' },
];

export default function AWBPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedAWB, setSelectedAWB] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);

  const filteredAWBs = MOCK_AWBS.filter(awb => 
    awb.id.includes(searchQuery) || 
    awb.origin.toLowerCase().includes(searchQuery.toLowerCase()) ||
    awb.dest.toLowerCase().includes(searchQuery.toLowerCase()) ||
    awb.shipper.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleCreateNew = () => {
    setSelectedAWB(null);
    setIsCreating(true);
  };

  const handleSelectAWB = (id: string) => {
    setSelectedAWB(id);
    setIsCreating(false);
  };

  const handleCloseForm = () => {
    setSelectedAWB(null);
    setIsCreating(false);
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'Ready for Carriage':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800"><CheckCircle2 className="w-3 h-3 mr-1" /> Ready</span>;
      case 'In Transit':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-purple-100 text-purple-800"><Clock className="w-3 h-3 mr-1" /> In Transit</span>;
      case 'Delivered':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800"><CheckCircle2 className="w-3 h-3 mr-1" /> Delivered</span>;
      case 'Draft':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800"><FileText className="w-3 h-3 mr-1" /> Draft</span>;
      case 'Exception':
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-rose-100 text-rose-800"><AlertCircle className="w-3 h-3 mr-1" /> Exception</span>;
      default:
        return <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">{status}</span>;
    }
  };

  if (isCreating || selectedAWB) {
    return (
      <div className="h-full flex flex-col">
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-2xl font-bold text-slate-900 tracking-tight">
              {isCreating ? 'Create New Air Waybill' : `Air Waybill ${selectedAWB}`}
            </h1>
            <p className="text-slate-500 text-sm mt-1">
              {isCreating ? 'Fill in the details to generate a new AWB.' : 'View and edit AWB details.'}
            </p>
          </div>
          <div className="flex space-x-3">
            <button onClick={handleCloseForm} className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors">
              Cancel
            </button>
            <button className="flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors">
              <Printer className="w-4 h-4 mr-2 text-slate-500" />
              Print
            </button>
            <button className="flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-indigo-700 shadow-sm transition-colors">
              <Download className="w-4 h-4 mr-2" />
              Save AWB
            </button>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto bg-slate-200/50 rounded-xl border border-slate-200 p-4 md:p-8 flex justify-center">
          <AWBForm awbNumber={selectedAWB || '125-'} isNew={isCreating} />
        </div>
      </div>
    );
  }

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Air Waybill Management</h1>
          <p className="text-slate-500 text-sm mt-1">Manage, track, and generate electronic Air Waybills (e-AWB).</p>
        </div>
        
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors">
            <Filter className="w-4 h-4 mr-2 text-slate-500" />
            Filter
          </button>
          <button onClick={handleCreateNew} className="flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-indigo-700 shadow-sm transition-colors">
            <Plus className="w-4 h-4 mr-2" />
            Create AWB
          </button>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <div className="relative w-96">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-slate-400" />
            </div>
            <input
              type="text"
              placeholder="Search by AWB number, origin, destination..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="block w-full pl-10 pr-3 py-2 border border-slate-300 rounded-md leading-5 bg-white placeholder-slate-500 focus:outline-none focus:placeholder-slate-400 focus:ring-1 focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm transition duration-150 ease-in-out"
            />
          </div>
          <div className="text-sm text-slate-500">
            Showing {filteredAWBs.length} AWBs
          </div>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200">
            <thead className="bg-slate-50">
              <tr>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">AWB Number</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Routing</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Shipper / Consignee</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Pieces / Weight</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Date</th>
                <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                <th scope="col" className="relative px-6 py-3"><span className="sr-only">Actions</span></th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {filteredAWBs.map((awb) => (
                <tr key={awb.id} className="hover:bg-slate-50 transition-colors cursor-pointer" onClick={() => handleSelectAWB(awb.id)}>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <FileText className="flex-shrink-0 h-5 w-5 text-slate-400 mr-3" />
                      <div className="text-sm font-medium text-indigo-600">{awb.id}</div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-slate-900 font-medium">{awb.origin} → {awb.dest}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-slate-900">{awb.shipper}</div>
                    <div className="text-xs text-slate-500">{awb.consignee}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-slate-900">{awb.pieces} pcs</div>
                    <div className="text-xs text-slate-500">{awb.weight} kg</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                    {awb.date}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    {getStatusBadge(awb.status)}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                    <button className="text-slate-400 hover:text-slate-600">
                      <MoreVertical className="h-5 w-5" />
                    </button>
                  </td>
                </tr>
              ))}
              {filteredAWBs.length === 0 && (
                <tr>
                  <td colSpan={7} className="px-6 py-12 text-center text-slate-500">
                    No Air Waybills found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
