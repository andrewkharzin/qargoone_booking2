import React from 'react';
import { BookingData } from '../context/BookingContext';
import { Save, X, Plane, Package, User, DollarSign, FileText, AlertTriangle } from 'lucide-react';

interface FullAWBEditorProps {
  editData: BookingData;
  handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => void;
  handleSave: () => void;
  handleCancel: () => void;
}

export function FullAWBEditor({ editData, handleChange, handleSave, handleCancel }: FullAWBEditorProps) {
  return (
    <div className="bg-slate-900 text-slate-300 rounded-xl shadow-2xl overflow-hidden font-mono text-sm border border-slate-700">
      {/* Header */}
      <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex justify-between items-center">
        <div className="flex items-center space-x-3">
          <div className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse"></div>
          <h2 className="text-lg font-bold text-white tracking-widest">CARGOSPOT PRO EDITOR // AWB DATA ENTRY</h2>
        </div>
        <div className="flex space-x-3">
          <button onClick={handleCancel} className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-white rounded font-bold transition-colors flex items-center">
            <X className="w-4 h-4 mr-2" /> CANCEL
          </button>
          <button onClick={handleSave} className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded font-bold transition-colors flex items-center shadow-[0_0_15px_rgba(16,185,129,0.5)]">
            <Save className="w-4 h-4 mr-2" /> COMMIT CHANGES
          </button>
        </div>
      </div>

      {/* Form Grid */}
      <div className="p-6 grid grid-cols-12 gap-6">
        
        {/* Section 1: Routing & Flight */}
        <div className="col-span-12 lg:col-span-4 space-y-4">
          <div className="border border-slate-700 rounded bg-slate-800/50 p-4">
            <h3 className="text-xs font-bold text-blue-400 mb-3 uppercase flex items-center border-b border-slate-700 pb-2">
              <Plane className="w-4 h-4 mr-2" /> Routing & Flight
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">ORIGIN</label>
                <input type="text" name="origin" value={editData.origin || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 uppercase" maxLength={3} />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">DESTINATION</label>
                <input type="text" name="dest" value={editData.dest || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 uppercase" maxLength={3} />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">FLIGHT NO.</label>
                <input type="text" name="flight" value={editData.flight || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 uppercase" />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">FLIGHT DATE</label>
                <input type="date" name="date" value={editData.date || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 uppercase" />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">FIRST CARRIER</label>
                <input type="text" name="firstCarrier" value={editData.firstCarrier || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-blue-500 focus:ring-1 focus:ring-blue-500 uppercase" maxLength={2} />
              </div>
            </div>
          </div>

          {/* Section 2: Accounting & Rating */}
          <div className="border border-slate-700 rounded bg-slate-800/50 p-4">
            <h3 className="text-xs font-bold text-emerald-400 mb-3 uppercase flex items-center border-b border-slate-700 pb-2">
              <DollarSign className="w-4 h-4 mr-2" /> Accounting & Rating
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">CURRENCY</label>
                <input type="text" name="currency" value={editData.currency || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 uppercase" maxLength={3} />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">ACCOUNTING INFO</label>
                <select name="accountingInfo" value={editData.accountingInfo || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 uppercase">
                  <option value="FREIGHT PREPAID">FREIGHT PREPAID</option>
                  <option value="FREIGHT COLLECT">FREIGHT COLLECT</option>
                  <option value="CASH">CASH</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">RATE CLASS</label>
                <input type="text" name="rateClass" value={editData.rateClass || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 uppercase" maxLength={1} />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">RATE/CHARGE</label>
                <input type="number" step="0.01" name="rateCharge" value={editData.rateCharge || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500" />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">VAL CARRIAGE</label>
                <input type="text" name="declaredValueCarriage" value={editData.declaredValueCarriage || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 uppercase" />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">VAL CUSTOMS</label>
                <input type="text" name="declaredValueCustoms" value={editData.declaredValueCustoms || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-emerald-500 focus:ring-1 focus:ring-emerald-500 uppercase" />
              </div>
            </div>
          </div>
        </div>

        {/* Section 3: Parties */}
        <div className="col-span-12 lg:col-span-4 space-y-4">
          <div className="border border-slate-700 rounded bg-slate-800/50 p-4">
            <h3 className="text-xs font-bold text-amber-400 mb-3 uppercase flex items-center border-b border-slate-700 pb-2">
              <User className="w-4 h-4 mr-2" /> Parties
            </h3>
            
            <div className="space-y-3">
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">SHIPPER NAME</label>
                <input type="text" name="shipperName" value={editData.shipperName || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 uppercase" />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">SHIPPER ADDRESS</label>
                <textarea name="shipperAddress" value={editData.shipperAddress || ''} onChange={handleChange} rows={2} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 uppercase" />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">SHIPPER A/C</label>
                <input type="text" name="shipperAccount" value={editData.shipperAccount || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 uppercase" />
              </div>
              
              <div className="border-t border-slate-700 my-3"></div>
              
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">CONSIGNEE NAME</label>
                <input type="text" name="consigneeName" value={editData.consigneeName || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 uppercase" />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">CONSIGNEE ADDRESS</label>
                <textarea name="consigneeAddress" value={editData.consigneeAddress || ''} onChange={handleChange} rows={2} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 uppercase" />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">CONSIGNEE A/C</label>
                <input type="text" name="consigneeAccount" value={editData.consigneeAccount || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 uppercase" />
              </div>

              <div className="border-t border-slate-700 my-3"></div>

              <div>
                <label className="block text-[10px] text-slate-500 mb-1">AGENT NAME</label>
                <input type="text" name="agentName" value={editData.agentName || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 uppercase" />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">AGENT IATA CODE</label>
                <input type="text" name="agentIataCode" value={editData.agentIataCode || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-amber-500 focus:ring-1 focus:ring-amber-500 uppercase" />
              </div>
            </div>
          </div>
        </div>

        {/* Section 4: Cargo Details */}
        <div className="col-span-12 lg:col-span-4 space-y-4">
          <div className="border border-slate-700 rounded bg-slate-800/50 p-4">
            <h3 className="text-xs font-bold text-purple-400 mb-3 uppercase flex items-center border-b border-slate-700 pb-2">
              <Package className="w-4 h-4 mr-2" /> Cargo Details
            </h3>
            
            <div className="grid grid-cols-3 gap-3 mb-3">
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">PIECES</label>
                <input type="number" name="pieces" value={editData.pieces || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500" />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">GROSS WT (KG)</label>
                <input type="number" step="0.1" name="weight" value={editData.weight || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500" />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">VOLUME (CBM)</label>
                <input type="number" step="0.01" name="volume" value={editData.volume || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500" />
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">NATURE & QUANTITY OF GOODS</label>
                <textarea name="natureOfGoods" value={editData.natureOfGoods || ''} onChange={handleChange} rows={3} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 uppercase" />
              </div>
              <div>
                <label className="block text-[10px] text-slate-500 mb-1">HANDLING INFO</label>
                <textarea name="handlingInfo" value={editData.handlingInfo || ''} onChange={handleChange} rows={2} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 uppercase" />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[10px] text-slate-500 mb-1">SHC (COMMA SEPARATED)</label>
                  <input type="text" name="shc" value={editData.shc || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 uppercase" placeholder="e.g. PER, DGR" />
                </div>
                <div>
                  <label className="block text-[10px] text-slate-500 mb-1">COMMODITY ITEM NO.</label>
                  <input type="text" name="commodityItemNo" value={editData.commodityItemNo || ''} onChange={handleChange} className="w-full bg-slate-900 border border-slate-700 rounded px-2 py-1.5 text-white focus:border-purple-500 focus:ring-1 focus:ring-purple-500 uppercase" />
                </div>
              </div>

              <div className="border-t border-slate-700 my-3"></div>
              
              <div className="grid grid-cols-2 gap-3">
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" name="isDGR" checked={editData.isDGR || false} onChange={(e) => handleChange({ target: { name: 'isDGR', value: e.target.checked } } as any)} className="form-checkbox bg-slate-900 border-slate-700 text-purple-500 rounded" />
                  <span className="text-[10px] text-slate-300">DANGEROUS GOODS</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" name="secureCargo" checked={editData.secureCargo || false} onChange={(e) => handleChange({ target: { name: 'secureCargo', value: e.target.checked } } as any)} className="form-checkbox bg-slate-900 border-slate-700 text-purple-500 rounded" />
                  <span className="text-[10px] text-slate-300">SECURE CARGO</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" name="consolidation" checked={editData.consolidation || false} onChange={(e) => handleChange({ target: { name: 'consolidation', value: e.target.checked } } as any)} className="form-checkbox bg-slate-900 border-slate-700 text-purple-500 rounded" />
                  <span className="text-[10px] text-slate-300">CONSOLIDATION</span>
                </label>
                <label className="flex items-center space-x-2 cursor-pointer">
                  <input type="checkbox" name="paperDocument" checked={editData.paperDocument || false} onChange={(e) => handleChange({ target: { name: 'paperDocument', value: e.target.checked } } as any)} className="form-checkbox bg-slate-900 border-slate-700 text-purple-500 rounded" />
                  <span className="text-[10px] text-slate-300">PAPER DOCUMENT</span>
                </label>
              </div>

            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
