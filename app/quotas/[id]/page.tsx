'use client';

import React, { useState, useEffect } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { useQuota, Agreement, QuotaUtilization } from '@/components/context/QuotaContext';
import { ArrowLeft, Briefcase, Plane, MapPin, Calendar, Scale, DollarSign, CheckCircle2, AlertTriangle, Clock, XCircle, FileText, Package, Edit, Trash2 } from 'lucide-react';
import Link from 'next/link';

export default function AgreementDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const { getAgreementById, getUtilizationsByAgreement, updateAgreementStatus } = useQuota();
  const [agreement, setAgreement] = useState<Agreement | null>(null);
  const [utilizations, setUtilizations] = useState<QuotaUtilization[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'utilization' | 'bookings'>('overview');

  useEffect(() => {
    if (params.id) {
      const found = getAgreementById(params.id as string);
      if (found) {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setAgreement(found);
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setUtilizations(getUtilizationsByAgreement(found.id));
      }
    }
  }, [params.id, getAgreementById, getUtilizationsByAgreement]);

  if (!agreement) {
    return <div className="p-8 text-center text-slate-500">Loading agreement details...</div>;
  }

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

  const totalDeadfreight = utilizations.reduce((sum, u) => sum + u.deadfreightAmount, 0);
  const totalChargeable = utilizations.reduce((sum, u) => sum + u.chargeableWeightKg, 0);

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div className="flex items-center space-x-4">
          <Link href="/quotas" className="p-2 bg-white border border-slate-200 rounded-lg hover:bg-slate-50 transition-colors">
            <ArrowLeft className="w-5 h-5 text-slate-600" />
          </Link>
          <div>
            <div className="flex items-center space-x-3">
              <h1 className="text-2xl font-bold text-slate-900">{agreement.agreementNumber}</h1>
              {getStatusBadge(agreement.status)}
            </div>
            <p className="text-sm text-slate-500 mt-1">
              {agreement.agreementType.replace('_', ' ')} &bull; {agreement.carrierId} &bull; {agreement.agentId}
            </p>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          {agreement.status === 'DRAFT' && (
            <button onClick={() => updateAgreementStatus(agreement.id, 'ACTIVE')} className="px-4 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700">Activate</button>
          )}
          {agreement.status === 'ACTIVE' && (
            <button onClick={() => updateAgreementStatus(agreement.id, 'SUSPENDED')} className="px-4 py-2 bg-amber-600 text-white rounded-lg text-sm font-medium hover:bg-amber-700">Suspend</button>
          )}
          <button className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:bg-slate-50">
            <Edit className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-slate-200">
        <nav className="-mb-px flex space-x-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'overview'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('utilization')}
            className={`whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm ${
              activeTab === 'utilization'
                ? 'border-blue-500 text-blue-600'
                : 'border-transparent text-slate-500 hover:text-slate-700 hover:border-slate-300'
            }`}
          >
            Utilization Periods
          </button>
        </nav>
      </div>

      {/* Tab Content */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Summary Cards */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <div className="text-sm font-medium text-slate-500 mb-1">Total Allocated</div>
              <div className="text-2xl font-bold text-slate-900">{(agreement.allocatedWeightKg / 1000).toFixed(1)} <span className="text-sm font-medium text-slate-500">tons</span></div>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <div className="text-sm font-medium text-slate-500 mb-1">Total Chargeable</div>
              <div className="text-2xl font-bold text-blue-600">{(totalChargeable / 1000).toFixed(1)} <span className="text-sm font-medium text-slate-500">tons</span></div>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <div className="text-sm font-medium text-slate-500 mb-1">Total Deadfreight</div>
              <div className="text-2xl font-bold text-rose-600">${totalDeadfreight.toLocaleString()}</div>
            </div>
            <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
              <div className="text-sm font-medium text-slate-500 mb-1">Rate</div>
              <div className="text-2xl font-bold text-emerald-600">${agreement.ratePerKg?.toFixed(2)} <span className="text-sm font-medium text-slate-500">/kg</span></div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Details Card */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
                <h3 className="text-lg font-medium text-slate-900">Agreement Details</h3>
              </div>
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs font-medium text-slate-500 uppercase">Route</div>
                    <div className="mt-1 text-sm font-medium text-slate-900">{agreement.originStation} &rarr; {agreement.destinationStation}</div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-500 uppercase">Flight</div>
                    <div className="mt-1 text-sm font-medium text-slate-900">{agreement.flightNumber || 'Any'}</div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-500 uppercase">Effective Date</div>
                    <div className="mt-1 text-sm font-medium text-slate-900">{new Date(agreement.effectiveDate).toLocaleDateString()}</div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-500 uppercase">Termination Date</div>
                    <div className="mt-1 text-sm font-medium text-slate-900">{new Date(agreement.terminationDate).toLocaleDateString()}</div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-500 uppercase">Aggregation Period</div>
                    <div className="mt-1 text-sm font-medium text-slate-900 capitalize">{agreement.periodType.toLowerCase()}ly</div>
                  </div>
                  <div>
                    <div className="text-xs font-medium text-slate-500 uppercase">Pivot Weight</div>
                    <div className="mt-1 text-sm font-medium text-slate-900">{agreement.pivotWeightPerUldKg ? `${agreement.pivotWeightPerUldKg} kg/ULD` : 'N/A'}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Terms Card */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 bg-slate-50">
                <h3 className="text-lg font-medium text-slate-900">Terms & Conditions</h3>
              </div>
              <div className="p-6 space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-600">Soft Block Allowed</span>
                  <span className="text-sm font-medium text-slate-900">{agreement.softBlockAllowed ? 'Yes' : 'No'}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-600">Min Weight Commitment</span>
                  <span className="text-sm font-medium text-slate-900">{agreement.minWeightCommitment ? `${agreement.minWeightCommitment.toLocaleString()} kg` : 'None'}</span>
                </div>
                <div className="flex items-center justify-between py-2 border-b border-slate-100">
                  <span className="text-sm text-slate-600">Currency</span>
                  <span className="text-sm font-medium text-slate-900">{agreement.currency}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'utilization' && (
        <div className="bg-white shadow-sm border border-slate-200 rounded-xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-slate-200">
              <thead className="bg-slate-50">
                <tr>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Period</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Pivot Wt.</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Gross Wt.</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Chargeable Wt.</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Deadfreight Wt.</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Penalty</th>
                  <th scope="col" className="px-6 py-3 text-left text-xs font-medium text-slate-500 uppercase tracking-wider">Status</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-slate-200">
                {utilizations.length > 0 ? (
                  utilizations.map((u) => (
                    <tr key={u.id} className="hover:bg-slate-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm font-medium text-slate-900">
                          {new Date(u.periodStart).toLocaleDateString()} - {new Date(u.periodEnd).toLocaleDateString()}
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                        {u.totalPivotWeightKg.toLocaleString()} kg
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500">
                        {u.totalGrossWeightKg.toLocaleString()} kg
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-slate-900">
                        {u.chargeableWeightKg.toLocaleString()} kg
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`text-sm font-medium ${u.deadfreightWeightKg > 0 ? 'text-rose-600' : 'text-slate-500'}`}>
                          {u.deadfreightWeightKg.toLocaleString()} kg
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`text-sm font-medium ${u.deadfreightAmount > 0 ? 'text-rose-600' : 'text-slate-500'}`}>
                          ${u.deadfreightAmount.toLocaleString()}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {u.isInvoiced ? (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">Invoiced</span>
                        ) : (
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">Pending</span>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={7} className="px-6 py-10 text-center text-slate-500">
                      No utilization data available for this agreement yet.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  );
}
