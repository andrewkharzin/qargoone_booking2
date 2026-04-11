'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useQuota, AgreementType, PeriodType } from '@/components/context/QuotaContext';
import { ArrowLeft, Save, Briefcase, Plane, MapPin, Calendar, Scale, DollarSign } from 'lucide-react';
import Link from 'next/link';

export default function NewAgreementPage() {
  const router = useRouter();
  const { addAgreement } = useQuota();
  const [formData, setFormData] = useState({
    agreementNumber: '',
    agreementType: 'BLOCK_SPACE' as AgreementType,
    carrierId: '',
    agentId: '',
    originStation: '',
    destinationStation: '',
    flightNumber: '',
    effectiveDate: '',
    terminationDate: '',
    periodType: 'WEEK' as PeriodType,
    allocatedWeightKg: '',
    allocatedVolumeM3: '',
    pivotWeightPerUldKg: '',
    ratePerKg: '',
    ratePerUld: '',
    currency: 'USD',
    minWeightCommitment: '',
    noShowPenaltyRate: '',
    softBlockAllowed: false,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const checked = (e.target as HTMLInputElement).checked;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    addAgreement({
      ...formData,
      allocatedWeightKg: Number(formData.allocatedWeightKg),
      allocatedVolumeM3: formData.allocatedVolumeM3 ? Number(formData.allocatedVolumeM3) : undefined,
      pivotWeightPerUldKg: formData.pivotWeightPerUldKg ? Number(formData.pivotWeightPerUldKg) : undefined,
      ratePerKg: formData.ratePerKg ? Number(formData.ratePerKg) : undefined,
      ratePerUld: formData.ratePerUld ? Number(formData.ratePerUld) : undefined,
      minWeightCommitment: formData.minWeightCommitment ? Number(formData.minWeightCommitment) : undefined,
      noShowPenaltyRate: formData.noShowPenaltyRate ? Number(formData.noShowPenaltyRate) : undefined,
    });
    
    router.push('/quotas');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-4">
          <Link href="/quotas" className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </Link>
          <div>
            <h1 className="text-2xl font-bold text-slate-900">Create New Agreement</h1>
            <p className="text-sm text-slate-500">Define quota terms, pricing, and capacity allocation.</p>
          </div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Basic Information */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center">
            <Briefcase className="w-5 h-5 mr-2 text-blue-600" />
            <h2 className="text-lg font-medium text-slate-900">Basic Information</h2>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Agreement Number *</label>
              <input required type="text" name="agreementNumber" value={formData.agreementNumber} onChange={handleChange} className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" placeholder="e.g. BSA-2024-001" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Agreement Type *</label>
              <select required name="agreementType" value={formData.agreementType} onChange={handleChange} className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                <option value="BLOCK_SPACE">Block Space Agreement</option>
                <option value="PIVOT_WEIGHT">Pivot Weight Agreement</option>
                <option value="EQUALIZATION">Equalization Agreement</option>
                <option value="CHARTER">Charter Agreement</option>
                <option value="SPOT">Spot Agreement</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Carrier ID *</label>
              <input required type="text" name="carrierId" value={formData.carrierId} onChange={handleChange} className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" placeholder="e.g. QR" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Agent ID *</label>
              <input required type="text" name="agentId" value={formData.agentId} onChange={handleChange} className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" placeholder="e.g. KUEHNE" />
            </div>
          </div>
        </div>

        {/* Routing & Schedule */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center">
            <MapPin className="w-5 h-5 mr-2 text-emerald-600" />
            <h2 className="text-lg font-medium text-slate-900">Routing & Schedule</h2>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Origin Station *</label>
              <input required type="text" name="originStation" value={formData.originStation} onChange={handleChange} className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm uppercase" maxLength={3} placeholder="SVO" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Destination Station *</label>
              <input required type="text" name="destinationStation" value={formData.destinationStation} onChange={handleChange} className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm uppercase" maxLength={3} placeholder="FRA" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Flight Number (Optional)</label>
              <input type="text" name="flightNumber" value={formData.flightNumber} onChange={handleChange} className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm uppercase" placeholder="QR1234" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Effective Date *</label>
              <input required type="date" name="effectiveDate" value={formData.effectiveDate} onChange={handleChange} className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Termination Date *</label>
              <input required type="date" name="terminationDate" value={formData.terminationDate} onChange={handleChange} className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Aggregation Period *</label>
              <select required name="periodType" value={formData.periodType} onChange={handleChange} className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                <option value="DAY">Daily</option>
                <option value="WEEK">Weekly</option>
                <option value="FORTNIGHT">Fortnight</option>
                <option value="MONTH">Monthly</option>
                <option value="FLIGHT">Per Flight</option>
              </select>
            </div>
          </div>
        </div>

        {/* Capacity & Pricing */}
        <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex items-center">
            <Scale className="w-5 h-5 mr-2 text-indigo-600" />
            <h2 className="text-lg font-medium text-slate-900">Capacity & Pricing</h2>
          </div>
          <div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Allocated Weight (kg) *</label>
              <input required type="number" name="allocatedWeightKg" value={formData.allocatedWeightKg} onChange={handleChange} className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" placeholder="50000" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Pivot Weight per ULD (kg)</label>
              <input type="number" name="pivotWeightPerUldKg" value={formData.pivotWeightPerUldKg} onChange={handleChange} className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" placeholder="700" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Allocated Volume (m³)</label>
              <input type="number" step="0.01" name="allocatedVolumeM3" value={formData.allocatedVolumeM3} onChange={handleChange} className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" placeholder="150" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Rate per kg</label>
              <div className="relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="text-slate-500 sm:text-sm">$</span>
                </div>
                <input type="number" step="0.01" name="ratePerKg" value={formData.ratePerKg} onChange={handleChange} className="pl-7 w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" placeholder="2.50" />
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Currency</label>
              <select name="currency" value={formData.currency} onChange={handleChange} className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm">
                <option value="USD">USD</option>
                <option value="EUR">EUR</option>
                <option value="GBP">GBP</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-1">Min Weight Commitment (kg)</label>
              <input type="number" name="minWeightCommitment" value={formData.minWeightCommitment} onChange={handleChange} className="w-full rounded-md border-slate-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm" placeholder="45000" />
            </div>
          </div>
          <div className="px-6 py-4 bg-slate-50 border-t border-slate-200">
            <div className="flex items-center">
              <input id="softBlockAllowed" name="softBlockAllowed" type="checkbox" checked={formData.softBlockAllowed} onChange={handleChange} className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-slate-300 rounded" />
              <label htmlFor="softBlockAllowed" className="ml-2 block text-sm text-slate-900">
                Allow Soft Block (Agent can release capacity without penalty before cutoff)
              </label>
            </div>
          </div>
        </div>

        <div className="flex justify-end space-x-4">
          <Link href="/quotas" className="px-4 py-2 border border-slate-300 rounded-lg shadow-sm text-sm font-medium text-slate-700 bg-white hover:bg-slate-50">
            Cancel
          </Link>
          <button type="submit" className="inline-flex items-center px-4 py-2 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">
            <Save className="w-4 h-4 mr-2" />
            Save Agreement
          </button>
        </div>
      </form>
    </div>
  );
}
