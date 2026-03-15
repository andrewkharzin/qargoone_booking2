import React, { useState } from 'react';
import { Calculator, Scale, ArrowRight, Info } from 'lucide-react';

export function VolumetricCalculator() {
  const [pieces, setPieces] = useState(1);
  const [length, setLength] = useState(120);
  const [width, setWidth] = useState(80);
  const [height, setHeight] = useState(100);
  const [actualWeight, setActualWeight] = useState(150);
  const [coefficient, setCoefficient] = useState(167); // Standard IATA volumetric coefficient (1 cbm = 167 kg)

  const volumeCbm = ((length * width * height) / 1000000) * pieces;
  const volumetricWeight = volumeCbm * coefficient;
  const chargeableWeight = Math.max(actualWeight, volumetricWeight);

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="px-6 py-5 border-b border-slate-200 flex items-center bg-slate-50">
        <Calculator className="w-5 h-5 text-indigo-600 mr-2" />
        <h2 className="text-lg font-semibold text-slate-900">Chargeable Weight Calculator</h2>
      </div>

      <div className="p-6 flex-1 flex flex-col">
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Pieces</label>
            <input 
              type="number" 
              value={pieces} 
              onChange={(e) => setPieces(Number(e.target.value))}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 font-mono text-slate-900"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Actual Wt (kg)</label>
            <input 
              type="number" 
              value={actualWeight} 
              onChange={(e) => setActualWeight(Number(e.target.value))}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 font-mono text-slate-900"
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Dimensions (cm) - L × W × H</label>
          <div className="flex items-center space-x-2">
            <input 
              type="number" 
              value={length} 
              onChange={(e) => setLength(Number(e.target.value))}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 font-mono text-slate-900 text-center"
            />
            <span className="text-slate-400 font-bold">×</span>
            <input 
              type="number" 
              value={width} 
              onChange={(e) => setWidth(Number(e.target.value))}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 font-mono text-slate-900 text-center"
            />
            <span className="text-slate-400 font-bold">×</span>
            <input 
              type="number" 
              value={height} 
              onChange={(e) => setHeight(Number(e.target.value))}
              className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 font-mono text-slate-900 text-center"
            />
          </div>
        </div>

        <div className="mb-6">
          <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Volumetric Coefficient</label>
          <select 
            value={coefficient}
            onChange={(e) => setCoefficient(Number(e.target.value))}
            className="w-full px-3 py-2 border border-slate-300 rounded-md focus:ring-indigo-500 focus:border-indigo-500 font-mono text-slate-900 bg-white"
          >
            <option value={167}>IATA Standard (167 kg/m³)</option>
            <option value={200}>Express Courier (200 kg/m³)</option>
            <option value={250}>Heavy Cargo (250 kg/m³)</option>
          </select>
        </div>

        <div className="mt-auto bg-slate-50 rounded-xl p-5 border border-slate-200">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-medium text-slate-600">Total Volume:</span>
            <span className="font-mono font-bold text-slate-900">{volumeCbm.toFixed(3)} m³</span>
          </div>
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm font-medium text-slate-600">Volumetric Weight:</span>
            <span className="font-mono font-bold text-slate-900">{volumetricWeight.toFixed(1)} kg</span>
          </div>
          
          <div className="h-px bg-slate-200 my-4"></div>
          
          <div className="flex justify-between items-center">
            <div className="flex items-center text-indigo-700 font-bold">
              <Scale className="w-5 h-5 mr-2" />
              Chargeable Weight
            </div>
            <div className="text-right">
              <span className="text-2xl font-mono font-black text-indigo-700">{chargeableWeight.toFixed(1)}</span>
              <span className="text-sm font-bold text-indigo-500 ml-1">kg</span>
            </div>
          </div>
          
          <div className="mt-3 flex items-start text-xs text-slate-500 bg-white p-3 rounded border border-slate-100">
            <Info className="w-4 h-4 mr-2 text-blue-400 shrink-0 mt-0.5" />
            <p>Chargeable weight is the greater of the Actual Weight ({actualWeight} kg) or Volumetric Weight ({volumetricWeight.toFixed(1)} kg).</p>
          </div>
        </div>
      </div>
    </div>
  );
}
