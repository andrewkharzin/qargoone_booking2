import React from 'react';
import { BookingData } from '../context/BookingContext';
import { useParties, Party } from '../context/PartyContext';
import { Save, X, Plane, Package, User, DollarSign, FileText, AlertTriangle } from 'lucide-react';

interface FullAWBEditorProps {
  editData: BookingData;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  handleSave: () => void;
  handleCancel: () => void;
}

export function FullAWBEditor({ editData, handleChange, handleSave, handleCancel }: FullAWBEditorProps) {
  const { parties } = useParties();

  const handlePartySelect = (type: 'shipper' | 'consignee' | 'agent', partyId: string) => {
    const party = parties.find(p => p.id === partyId);
    if (!party) return;

    if (type === 'shipper') {
      handleChange({ target: { name: 'shipperName', value: party.name } } as any);
      handleChange({ target: { name: 'shipperAddress', value: party.address } } as any);
      handleChange({ target: { name: 'shipperAccount', value: party.accountNumber || '' } } as any);
    } else if (type === 'consignee') {
      handleChange({ target: { name: 'consigneeName', value: party.name } } as any);
      handleChange({ target: { name: 'consigneeAddress', value: party.address } } as any);
      handleChange({ target: { name: 'consigneeAccount', value: party.accountNumber || '' } } as any);
    } else if (type === 'agent') {
      handleChange({ target: { name: 'agentName', value: party.name } } as any);
      handleChange({ target: { name: 'agentIataCode', value: party.iataCode || '' } } as any);
    }
  };

  return (
    <div className="bg-white text-slate-900 rounded-xl shadow-sm border border-slate-200 overflow-hidden font-sans text-sm">
      {/* Header */}
      <div className="bg-slate-50 px-6 py-4 border-b border-slate-200 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
          <h2 className="text-lg font-bold text-slate-800 tracking-tight">AWB Editor</h2>
        </div>
        <div className="flex space-x-3">
          <button onClick={handleCancel} className="px-4 py-2 bg-white border border-slate-300 hover:bg-slate-50 text-slate-700 rounded-lg font-medium transition-colors flex items-center shadow-sm">
            <X className="w-4 h-4 mr-2" /> Cancel
          </button>
          <button onClick={handleSave} className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-medium transition-colors flex items-center shadow-sm">
            <Save className="w-4 h-4 mr-2" /> Save Changes
          </button>
        </div>
      </div>

      {/* Form Grid */}
      <div className="p-6 grid grid-cols-12 gap-6">
        
        {/* Section 1: Routing & Flight */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="border border-slate-200 rounded-xl bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center border-b border-slate-100 pb-3">
              <Plane className="w-4 h-4 mr-2 text-indigo-500" /> Routing & Flight
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Origin</label>
                <input type="text" name="origin" value={editData.origin || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 uppercase transition-colors" maxLength={3} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Destination</label>
                <input type="text" name="dest" value={editData.dest || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 uppercase transition-colors" maxLength={3} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Flight No.</label>
                <input type="text" name="flight" value={editData.flight || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 uppercase transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Flight Date</label>
                <input type="date" name="date" value={editData.date || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 uppercase transition-colors" />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">e-AWB Type</label>
                <select name="eAwbType" value={editData.eAwbType || 'NONE'} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 uppercase transition-colors">
                  <option value="NONE">None (Paper AWB)</option>
                  <option value="EAW">EAW (e-AWB without Pouch)</option>
                  <option value="EAP">EAP (e-AWB with Pouch)</option>
                  <option value="ECC">ECC (e-AWB entered by Airline)</option>
                  <option value="ECP">ECP (Paper AWB entered by Airline)</option>
                  <option value="ECX">ECX (Paper AWB entered by Airline)</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">First Carrier</label>
                <input type="text" name="firstCarrier" value={editData.firstCarrier || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 uppercase transition-colors" maxLength={2} />
              </div>
            </div>
          </div>

          {/* Section 2: Accounting & Rating */}
          <div className="border border-slate-200 rounded-xl bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center border-b border-slate-100 pb-3">
              <DollarSign className="w-4 h-4 mr-2 text-emerald-500" /> Accounting & Rating
            </h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Currency</label>
                <input type="text" name="currency" value={editData.currency || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 uppercase transition-colors" maxLength={3} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Accounting Info</label>
                <select name="accountingInfo" value={editData.accountingInfo || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 uppercase transition-colors">
                  <option value="FREIGHT PREPAID">FREIGHT PREPAID</option>
                  <option value="FREIGHT COLLECT">FREIGHT COLLECT</option>
                  <option value="CASH">CASH</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Rate Class</label>
                <input type="text" name="rateClass" value={editData.rateClass || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 uppercase transition-colors" maxLength={1} />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Rate/Charge</label>
                <input type="number" step="0.01" name="rateCharge" value={editData.rateCharge || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Chargeable Wt (kg)</label>
                <input type="number" step="0.1" name="chargeableWeight" value={editData.chargeableWeight || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Total Amount</label>
                <input type="number" step="0.01" name="totalAmount" value={editData.totalAmount || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Fuel Surcharge (MY)</label>
                <input type="number" step="0.01" name="fuelSurcharge" value={editData.fuelSurcharge || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Security Surcharge (XB)</label>
                <input type="number" step="0.01" name="securitySurcharge" value={editData.securitySurcharge || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 transition-colors" />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Other Charges (e.g. CG, CC, RA)</label>
                <input type="text" name="otherCharges" value={editData.otherCharges || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 uppercase transition-colors" placeholder="e.g. CG10.00, CC5.00" />
              </div>
              <div className="col-span-2">
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Accounting Status</label>
                <select name="accountingStatus" value={editData.accountingStatus || 'Pending'} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 uppercase transition-colors">
                  <option value="Pending">PENDING</option>
                  <option value="Invoiced">INVOICED</option>
                  <option value="Paid">PAID</option>
                  <option value="Overdue">OVERDUE</option>
                </select>
              </div>
              <div className="col-span-2">
                <button
                  onClick={() => {
                    const grossWt = Number(editData.weight) || 0;
                    const vol = Number(editData.volume) || 0;
                    const volWt = vol * 167; // Standard 1:6000 conversion
                    const chgWt = Math.max(grossWt, volWt);
                    const rate = Number(editData.rateCharge) || 0;
                    const fuel = Number(editData.fuelSurcharge) || 0;
                    const security = Number(editData.securitySurcharge) || 0;
                    const total = (chgWt * rate) + fuel + security;
                    
                    handleChange({ target: { name: 'chargeableWeight', value: chgWt.toFixed(1) } } as any);
                    handleChange({ target: { name: 'totalAmount', value: total.toFixed(2) } } as any);
                  }}
                  className="w-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200 rounded-lg px-4 py-2 text-sm font-semibold transition-colors"
                >
                  Auto-Calculate Charges
                </button>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Val Carriage</label>
                <input type="text" name="declaredValueCarriage" value={editData.declaredValueCarriage || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 uppercase transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Val Customs</label>
                <input type="text" name="declaredValueCustoms" value={editData.declaredValueCustoms || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 uppercase transition-colors" />
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Parties */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="border border-slate-200 rounded-xl bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center border-b border-slate-100 pb-3">
              <User className="w-4 h-4 mr-2 text-amber-500" /> Parties
            </h3>
            
            <div className="space-y-4">
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Shipper</label>
                  <select 
                    onChange={(e) => handlePartySelect('shipper', e.target.value)}
                    className="text-xs bg-slate-50 border border-slate-200 rounded px-2 py-1 text-slate-700"
                  >
                    <option value="">Select Shipper...</option>
                    {parties.filter(p => p.type === 'SHIPPER').map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <input type="text" name="shipperName" placeholder="Name" value={editData.shipperName || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 uppercase transition-colors mb-2" />
                <textarea name="shipperAddress" placeholder="Address" value={editData.shipperAddress || ''} onChange={handleChange} rows={2} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 uppercase transition-colors mb-2" />
                <input type="text" name="shipperAccount" placeholder="A/C Number" value={editData.shipperAccount || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 uppercase transition-colors" />
              </div>
              
              <div className="border-t border-slate-100"></div>
              
              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Consignee</label>
                  <select 
                    onChange={(e) => handlePartySelect('consignee', e.target.value)}
                    className="text-xs bg-slate-50 border border-slate-200 rounded px-2 py-1 text-slate-700"
                  >
                    <option value="">Select Consignee...</option>
                    {parties.filter(p => p.type === 'CONSIGNEE').map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <input type="text" name="consigneeName" placeholder="Name" value={editData.consigneeName || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 uppercase transition-colors mb-2" />
                <textarea name="consigneeAddress" placeholder="Address" value={editData.consigneeAddress || ''} onChange={handleChange} rows={2} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 uppercase transition-colors mb-2" />
                <input type="text" name="consigneeAccount" placeholder="A/C Number" value={editData.consigneeAccount || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 uppercase transition-colors" />
              </div>

              <div className="border-t border-slate-100"></div>

              <div>
                <div className="flex justify-between items-center mb-1.5">
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Agent</label>
                  <select 
                    onChange={(e) => handlePartySelect('agent', e.target.value)}
                    className="text-xs bg-slate-50 border border-slate-200 rounded px-2 py-1 text-slate-700"
                  >
                    <option value="">Select Agent...</option>
                    {parties.filter(p => p.type === 'AGENT').map(p => (
                      <option key={p.id} value={p.id}>{p.name}</option>
                    ))}
                  </select>
                </div>
                <input type="text" name="agentName" placeholder="Name" value={editData.agentName || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 uppercase transition-colors mb-2" />
                <input type="text" name="agentIataCode" placeholder="IATA Code" value={editData.agentIataCode || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-amber-500 focus:ring-1 focus:ring-amber-500 uppercase transition-colors" />
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Cargo Details */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <div className="border border-slate-200 rounded-xl bg-white p-5 shadow-sm">
            <h3 className="text-sm font-bold text-slate-800 mb-4 flex items-center border-b border-slate-100 pb-3">
              <Package className="w-4 h-4 mr-2 text-purple-500" /> Cargo Details
            </h3>
            
            <div className="grid grid-cols-3 gap-4 mb-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Pieces</label>
                <input type="number" name="pieces" value={editData.pieces || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Gross Wt (kg)</label>
                <input type="number" step="0.1" name="weight" value={editData.weight || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Volume (cbm)</label>
                <input type="number" step="0.01" name="volume" value={editData.volume || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 transition-colors" />
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Nature & Quantity of Goods</label>
                <textarea name="natureOfGoods" value={editData.natureOfGoods || ''} onChange={handleChange} rows={3} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 uppercase transition-colors" />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Handling Info</label>
                <textarea name="handlingInfo" value={editData.handlingInfo || ''} onChange={handleChange} rows={2} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 uppercase transition-colors" />
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">SHC (Comma Separated)</label>
                  <input type="text" name="shc" value={editData.shc || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 uppercase transition-colors" placeholder="e.g. PER, DGR" />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 mb-1.5 uppercase tracking-wider">Commodity Item No.</label>
                  <input type="text" name="commodityItemNo" value={editData.commodityItemNo || ''} onChange={handleChange} className="w-full bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-900 focus:border-purple-500 focus:ring-1 focus:ring-purple-500 uppercase transition-colors" />
                </div>
              </div>

              <div className="border-t border-slate-100 my-4"></div>
              
              <div className="grid grid-cols-2 gap-3">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" name="isDGR" checked={editData.isDGR || false} onChange={(e) => handleChange({ target: { name: 'isDGR', value: e.target.checked } } as any)} className="form-checkbox text-purple-600 rounded border-slate-300 focus:ring-purple-500" />
                  <span className="text-xs font-medium text-slate-700">Dangerous Goods</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" name="secureCargo" checked={editData.secureCargo || false} onChange={(e) => handleChange({ target: { name: 'secureCargo', value: e.target.checked } } as any)} className="form-checkbox text-purple-600 rounded border-slate-300 focus:ring-purple-500" />
                  <span className="text-xs font-medium text-slate-700">Secure Cargo</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" name="consolidation" checked={editData.consolidation || false} onChange={(e) => handleChange({ target: { name: 'consolidation', value: e.target.checked } } as any)} className="form-checkbox text-purple-600 rounded border-slate-300 focus:ring-purple-500" />
                  <span className="text-xs font-medium text-slate-700">Consolidation</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" name="paperDocument" checked={editData.paperDocument || false} onChange={(e) => handleChange({ target: { name: 'paperDocument', value: e.target.checked } } as any)} className="form-checkbox text-purple-600 rounded border-slate-300 focus:ring-purple-500" />
                  <span className="text-xs font-medium text-slate-700">Paper Document</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" name="specialCargo" checked={editData.specialCargo || false} onChange={(e) => handleChange({ target: { name: 'specialCargo', value: e.target.checked } } as any)} className="form-checkbox text-purple-600 rounded border-slate-300 focus:ring-purple-500" />
                  <span className="text-xs font-medium text-slate-700">Special Cargo</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" name="liveAnimals" checked={editData.liveAnimals || false} onChange={(e) => handleChange({ target: { name: 'liveAnimals', value: e.target.checked } } as any)} className="form-checkbox text-purple-600 rounded border-slate-300 focus:ring-purple-500" />
                  <span className="text-xs font-medium text-slate-700">Live Animals</span>
                </label>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}

