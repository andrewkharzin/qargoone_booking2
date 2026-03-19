'use client';

import React, { useState } from 'react';
import { useTariffs, Tariff } from '@/components/context/TariffContext';
import { Search, Plus, Edit2, Trash2, DollarSign, Calendar, MapPin } from 'lucide-react';

export default function TariffsPage() {
  const { tariffs, addTariff, updateTariff, deleteTariff, products } = useTariffs();
  const [searchTerm, setSearchTerm] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTariff, setEditingTariff] = useState<Tariff | null>(null);

  const [formData, setFormData] = useState<Omit<Tariff, 'id'>>({
    productCode: '',
    origin: '',
    destination: '',
    tariffType: 'WEIGHT_BASED',
    minRate: 0,
    weightRates: null,
    validFrom: '',
    validTo: '',
    currency: 'USD',
    includesVat: true,
    airlineId: 1
  });

  const [weightRatesStr, setWeightRatesStr] = useState('');

  const filteredTariffs = tariffs.filter(t => 
    t.origin.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.destination.toLowerCase().includes(searchTerm.toLowerCase()) ||
    t.productCode.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleOpenModal = (tariff?: Tariff) => {
    if (tariff) {
      setEditingTariff(tariff);
      setFormData(tariff);
      setWeightRatesStr(tariff.weightRates ? JSON.stringify(tariff.weightRates) : '');
    } else {
      setEditingTariff(null);
      setFormData({
        productCode: '',
        origin: '',
        destination: '',
        tariffType: 'WEIGHT_BASED',
        minRate: 0,
        weightRates: null,
        validFrom: '',
        validTo: '',
        currency: 'USD',
        includesVat: true,
        airlineId: 1
      });
      setWeightRatesStr('');
    }
    setIsModalOpen(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    let parsedWeightRates = null;
    if (formData.tariffType === 'WEIGHT_BASED' && weightRatesStr) {
      try {
        parsedWeightRates = JSON.parse(weightRatesStr);
      } catch (err) {
        alert('Invalid JSON for weight rates. Example: {"-45": 5.50, "+45": 4.20}');
        return;
      }
    }

    const finalData = { ...formData, weightRates: parsedWeightRates };

    if (editingTariff) {
      updateTariff(editingTariff.id, finalData);
    } else {
      addTariff(finalData);
    }
    setIsModalOpen(false);
  };

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">Airline Tariffs</h1>
          <p className="text-slate-500">Manage cargo rates and pricing rules.</p>
        </div>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
        >
          <Plus className="w-4 h-4 mr-2" />
          Add Tariff
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-slate-200">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
            <input
              type="text"
              placeholder="Search by origin, destination, or product code..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-50 text-slate-600 font-medium border-b border-slate-200">
              <tr>
                <th className="px-6 py-3">Route</th>
                <th className="px-6 py-3">Product</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3">Min Rate</th>
                <th className="px-6 py-3">Validity</th>
                <th className="px-6 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {filteredTariffs.map((tariff) => (
                <tr key={tariff.id} className="hover:bg-slate-50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center font-medium text-slate-900">
                      <MapPin className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                      {tariff.origin} &rarr; {tariff.destination}
                    </div>
                  </td>
                  <td className="px-6 py-4 font-mono text-slate-700">{tariff.productCode}</td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${
                      tariff.tariffType === 'WEIGHT_BASED' ? 'bg-blue-100 text-blue-800' : 'bg-emerald-100 text-emerald-800'
                    }`}>
                      {tariff.tariffType.replace('_', ' ')}
                    </span>
                  </td>
                  <td className="px-6 py-4 font-mono text-slate-900">
                    {tariff.minRate.toFixed(2)} {tariff.currency}
                  </td>
                  <td className="px-6 py-4 text-slate-600">
                    <div className="flex items-center text-xs">
                      <Calendar className="w-3.5 h-3.5 mr-1.5 text-slate-400" />
                      {tariff.validFrom} to {tariff.validTo}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end space-x-2">
                      <button
                        onClick={() => handleOpenModal(tariff)}
                        className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                      >
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => deleteTariff(tariff.id)}
                        className="p-1.5 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
              {filteredTariffs.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-slate-500">
                    No tariffs found matching your search.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-2xl overflow-hidden max-h-[90vh] flex flex-col">
            <div className="px-6 py-4 border-b border-slate-200 flex justify-between items-center">
              <h2 className="text-lg font-bold text-slate-900">
                {editingTariff ? 'Edit Tariff' : 'Add Tariff'}
              </h2>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-slate-400 hover:text-slate-600"
              >
                &times;
              </button>
            </div>
            
            <div className="overflow-y-auto p-6">
              <form id="tariff-form" onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Origin</label>
                    <input
                      type="text"
                      required
                      maxLength={3}
                      value={formData.origin}
                      onChange={e => setFormData({...formData, origin: e.target.value.toUpperCase()})}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 uppercase"
                      placeholder="e.g. LHR"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Destination</label>
                    <input
                      type="text"
                      required
                      maxLength={3}
                      value={formData.destination}
                      onChange={e => setFormData({...formData, destination: e.target.value.toUpperCase()})}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 uppercase"
                      placeholder="e.g. JFK"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Product Code</label>
                    <select
                      required
                      value={formData.productCode}
                      onChange={e => setFormData({...formData, productCode: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="">Select Product...</option>
                      {products.map(p => (
                        <option key={p.id} value={p.code}>{p.code} - {p.name}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Tariff Type</label>
                    <select
                      required
                      value={formData.tariffType}
                      onChange={e => setFormData({...formData, tariffType: e.target.value as 'WEIGHT_BASED' | 'FLAT_RATE'})}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    >
                      <option value="WEIGHT_BASED">Weight Based</option>
                      <option value="FLAT_RATE">Flat Rate</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Min Rate</label>
                    <div className="relative">
                      <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                      <input
                        type="number"
                        step="0.01"
                        required
                        value={formData.minRate}
                        onChange={e => setFormData({...formData, minRate: parseFloat(e.target.value) || 0})}
                        className="w-full pl-9 pr-4 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Currency</label>
                    <input
                      type="text"
                      required
                      maxLength={3}
                      value={formData.currency}
                      onChange={e => setFormData({...formData, currency: e.target.value.toUpperCase()})}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 uppercase"
                    />
                  </div>
                </div>

                {formData.tariffType === 'WEIGHT_BASED' && (
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Weight Rates (JSON)</label>
                    <textarea
                      rows={3}
                      required
                      value={weightRatesStr}
                      onChange={e => setWeightRatesStr(e.target.value)}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm font-mono focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder='{"-45": 5.50, "+45": 4.20, "+100": 3.80}'
                    />
                    <p className="text-xs text-slate-500 mt-1">Provide rates as JSON object mapping weight breaks to rates.</p>
                  </div>
                )}

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Valid From</label>
                    <input
                      type="date"
                      required
                      value={formData.validFrom}
                      onChange={e => setFormData({...formData, validFrom: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">Valid To</label>
                    <input
                      type="date"
                      required
                      value={formData.validTo}
                      onChange={e => setFormData({...formData, validTo: e.target.value})}
                      className="w-full px-3 py-2 border border-slate-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="flex items-center space-x-2 text-sm text-slate-700">
                    <input
                      type="checkbox"
                      checked={formData.includesVat}
                      onChange={e => setFormData({...formData, includesVat: e.target.checked})}
                      className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                    />
                    <span>Includes VAT</span>
                  </label>
                </div>
              </form>
            </div>
            
            <div className="px-6 py-4 border-t border-slate-200 flex justify-end space-x-3 bg-slate-50">
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="px-4 py-2 text-slate-700 bg-white border border-slate-300 rounded-lg text-sm font-medium hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                type="submit"
                form="tariff-form"
                className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700"
              >
                {editingTariff ? 'Save Changes' : 'Add Tariff'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
