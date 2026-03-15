import React, { useState } from 'react';
import { Box, Maximize, Layers, AlertTriangle, CheckCircle2 } from 'lucide-react';

export function ULDPlanner() {
  const [activeUld, setActiveUld] = useState('AKE12345BA');

  const ulds = [
    { id: 'AKE12345BA', type: 'LD3', maxWeight: 1588, currentWeight: 1420, volume: 4.5, currentVolume: 4.1, status: 'optimal' },
    { id: 'PMC98765BA', type: 'Pallet', maxWeight: 6800, currentWeight: 6950, volume: 11.5, currentVolume: 10.2, status: 'overweight' },
    { id: 'ALF45678BA', type: 'LD6', maxWeight: 3175, currentWeight: 1200, volume: 8.9, currentVolume: 3.5, status: 'underutilized' },
  ];

  const selectedUld = ulds.find(u => u.id === activeUld) || ulds[0];
  const weightPercent = Math.min(100, Math.round((selectedUld.currentWeight / selectedUld.maxWeight) * 100));
  const volumePercent = Math.min(100, Math.round((selectedUld.currentVolume / selectedUld.volume) * 100));

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center bg-slate-50">
        <div className="flex items-center space-x-2">
          <Box className="w-5 h-5 text-indigo-600" />
          <h2 className="text-lg font-semibold text-slate-900">ULD Capacity Planner</h2>
        </div>
        <span className="px-2.5 py-1 bg-indigo-100 text-indigo-800 text-xs font-bold rounded-full uppercase tracking-wide">
          Flight AC701
        </span>
      </div>

      <div className="flex flex-col md:flex-row flex-1">
        {/* ULD List Sidebar */}
        <div className="w-full md:w-1/3 border-r border-slate-200 bg-slate-50/50 p-4 space-y-3">
          <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Assigned ULDs</h3>
          {ulds.map(uld => (
            <button
              key={uld.id}
              onClick={() => setActiveUld(uld.id)}
              className={`w-full text-left p-3 rounded-lg border transition-all ${
                activeUld === uld.id 
                  ? 'bg-white border-indigo-300 shadow-sm ring-1 ring-indigo-500/20' 
                  : 'bg-white/60 border-slate-200 hover:bg-white hover:border-slate-300'
              }`}
            >
              <div className="flex justify-between items-start mb-1">
                <span className="font-mono font-bold text-slate-800">{uld.id}</span>
                <UldStatusIcon status={uld.status} />
              </div>
              <div className="text-xs text-slate-500 font-medium">Type: {uld.type}</div>
            </button>
          ))}
          <button className="w-full py-2 border-2 border-dashed border-slate-300 rounded-lg text-sm font-medium text-slate-500 hover:text-indigo-600 hover:border-indigo-300 transition-colors">
            + Assign New ULD
          </button>
        </div>

        {/* ULD Details */}
        <div className="w-full md:w-2/3 p-6 flex flex-col">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h3 className="text-2xl font-mono font-bold text-slate-900">{selectedUld.id}</h3>
              <p className="text-sm text-slate-500 font-medium mt-1">Type: {selectedUld.type} Container</p>
            </div>
            <div className="text-right">
              <span className="text-sm text-slate-500 font-medium">Status</span>
              <div className="mt-1">
                <UldStatusBadge status={selectedUld.status} />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-6 mb-8">
            {/* Weight Metric */}
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center text-slate-700 font-semibold">
                  <Maximize className="w-4 h-4 mr-2 text-slate-400" />
                  Weight
                </div>
                <span className="font-mono text-sm text-slate-500">{selectedUld.currentWeight} / {selectedUld.maxWeight} kg</span>
              </div>
              
              <div className="relative pt-1">
                <div className="overflow-hidden h-3 text-xs flex rounded-full bg-slate-200">
                  <div 
                    style={{ width: `${weightPercent}%` }} 
                    className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${
                      selectedUld.status === 'overweight' ? 'bg-rose-500' : 'bg-indigo-500'
                    }`}
                  ></div>
                </div>
                <div className="flex justify-between text-xs font-medium text-slate-500 mt-2">
                  <span>0%</span>
                  <span className={selectedUld.status === 'overweight' ? 'text-rose-600 font-bold' : 'text-indigo-600 font-bold'}>
                    {weightPercent}%
                  </span>
                </div>
              </div>
            </div>

            {/* Volume Metric */}
            <div className="bg-slate-50 rounded-xl p-5 border border-slate-100">
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center text-slate-700 font-semibold">
                  <Layers className="w-4 h-4 mr-2 text-slate-400" />
                  Volume
                </div>
                <span className="font-mono text-sm text-slate-500">{selectedUld.currentVolume} / {selectedUld.volume} m³</span>
              </div>
              
              <div className="relative pt-1">
                <div className="overflow-hidden h-3 text-xs flex rounded-full bg-slate-200">
                  <div 
                    style={{ width: `${volumePercent}%` }} 
                    className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-emerald-500"
                  ></div>
                </div>
                <div className="flex justify-between text-xs font-medium text-slate-500 mt-2">
                  <span>0%</span>
                  <span className="text-emerald-600 font-bold">{volumePercent}%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Visual Representation Placeholder */}
          <div className="flex-1 bg-slate-100 rounded-xl border border-slate-200 border-dashed flex items-center justify-center relative overflow-hidden min-h-[200px]">
            <div className="absolute inset-0 opacity-10" style={{ backgroundImage: 'radial-gradient(#94a3b8 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            <div className="text-center z-10">
              <Box className="w-12 h-12 text-slate-300 mx-auto mb-3" />
              <p className="text-sm font-medium text-slate-500">3D Load Visualization</p>
              <p className="text-xs text-slate-400 mt-1">Select individual pieces to view placement</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function UldStatusIcon({ status }: { status: string }) {
  if (status === 'optimal') return <CheckCircle2 className="w-4 h-4 text-emerald-500" />;
  if (status === 'overweight') return <AlertTriangle className="w-4 h-4 text-rose-500" />;
  return <div className="w-4 h-4 rounded-full border-2 border-amber-400" />;
}

function UldStatusBadge({ status }: { status: string }) {
  if (status === 'optimal') {
    return <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full uppercase tracking-wide">Optimal Load</span>;
  }
  if (status === 'overweight') {
    return <span className="px-2.5 py-1 bg-rose-100 text-rose-800 text-xs font-bold rounded-full uppercase tracking-wide">Overweight</span>;
  }
  return <span className="px-2.5 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full uppercase tracking-wide">Underutilized</span>;
}
