import React, { useState } from 'react';
import { Box, Maximize, Layers, AlertTriangle, CheckCircle2, Package, Eye, Monitor, BoxSelect } from 'lucide-react';

export function ULDPlanner() {
  const [activeUld, setActiveUld] = useState('AKE12345BA');
  const [displayMode, setDisplayMode] = useState<'wireframe' | 'solid' | 'realistic'>('realistic');

  const ulds = [
    { id: 'AKE12345BA', type: 'LD3', maxWeight: 1588, currentWeight: 1420, volume: 4.5, currentVolume: 4.1, status: 'optimal' },
    { id: 'PMC98765BA', type: 'Pallet', maxWeight: 6800, currentWeight: 6950, volume: 11.5, currentVolume: 10.2, status: 'overweight' },
    { id: 'ALF45678BA', type: 'LD6', maxWeight: 3175, currentWeight: 1200, volume: 8.9, currentVolume: 3.5, status: 'underutilized' },
  ];

  const packages = [
    { id: 'PKG-001', type: 'Standard Box', weight: 25, dims: '40x40x40', color: 'bg-amber-600' },
    { id: 'PKG-002', type: 'Euro Pallet', weight: 450, dims: '120x80x100', color: 'bg-blue-600' },
    { id: 'PKG-003', type: 'Drum (Liquid)', weight: 200, dims: '60x60x90', color: 'bg-emerald-600' },
    { id: 'PKG-004', type: 'Odd-size Crate', weight: 150, dims: '200x30x40', color: 'bg-purple-600' },
    { id: 'PKG-005', type: 'Temperature Controlled', weight: 80, dims: '80x60x60', color: 'bg-cyan-500' },
  ];

  const selectedUld = ulds.find(u => u.id === activeUld) || ulds[0];
  const weightPercent = Math.min(100, Math.round((selectedUld.currentWeight / selectedUld.maxWeight) * 100));
  const volumePercent = Math.min(100, Math.round((selectedUld.currentVolume / selectedUld.volume) * 100));

  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center bg-slate-50">
        <div className="flex items-center space-x-2">
          <Box className="w-5 h-5 text-indigo-600" />
          <h2 className="text-lg font-semibold text-slate-900">ULD Load Planning & Visualization</h2>
        </div>
        <div className="flex items-center space-x-4">
          <div className="flex bg-slate-200 p-1 rounded-lg">
            <button 
              onClick={() => setDisplayMode('wireframe')}
              className={`px-3 py-1 text-xs font-bold rounded-md flex items-center transition-colors ${displayMode === 'wireframe' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              <BoxSelect className="w-3 h-3 mr-1" /> Wireframe
            </button>
            <button 
              onClick={() => setDisplayMode('solid')}
              className={`px-3 py-1 text-xs font-bold rounded-md flex items-center transition-colors ${displayMode === 'solid' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              <Box className="w-3 h-3 mr-1" /> Solid
            </button>
            <button 
              onClick={() => setDisplayMode('realistic')}
              className={`px-3 py-1 text-xs font-bold rounded-md flex items-center transition-colors ${displayMode === 'realistic' ? 'bg-white text-indigo-700 shadow-sm' : 'text-slate-600 hover:text-slate-900'}`}
            >
              <Monitor className="w-3 h-3 mr-1" /> Realistic
            </button>
          </div>
          <span className="px-2.5 py-1 bg-indigo-100 text-indigo-800 text-xs font-bold rounded-full uppercase tracking-wide">
            Flight AC701
          </span>
        </div>
      </div>

      <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
        {/* Sidebar */}
        <div className="w-full md:w-1/4 border-r border-slate-200 bg-slate-50/50 flex flex-col h-full overflow-y-auto">
          <div className="p-4 border-b border-slate-200">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Assigned ULDs</h3>
            <div className="space-y-2">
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
            </div>
          </div>
          
          <div className="p-4 flex-1">
            <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Package Manifest</h3>
            <div className="space-y-2">
              {packages.map(pkg => (
                <div key={pkg.id} className="bg-white border border-slate-200 rounded-lg p-2 flex items-center text-sm cursor-grab hover:border-indigo-300 transition-colors">
                  <div className={`w-3 h-3 rounded-full ${pkg.color} mr-3 shrink-0`}></div>
                  <div className="flex-1 min-w-0">
                    <div className="font-bold text-slate-800 truncate">{pkg.type}</div>
                    <div className="text-xs text-slate-500 font-mono">{pkg.dims} cm • {pkg.weight}kg</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="w-full md:w-3/4 p-6 flex flex-col h-full overflow-y-auto">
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

          <div className="grid grid-cols-2 gap-6 mb-6">
            {/* Weight Metric */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center text-slate-700 font-semibold text-sm">
                  <Maximize className="w-4 h-4 mr-2 text-slate-400" />
                  Weight
                </div>
                <span className="font-mono text-xs font-bold text-slate-600">{selectedUld.currentWeight} / {selectedUld.maxWeight} kg</span>
              </div>
              <div className="relative pt-1">
                <div className="overflow-hidden h-2 text-xs flex rounded-full bg-slate-200">
                  <div style={{ width: `${weightPercent}%` }} className={`shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center ${selectedUld.status === 'overweight' ? 'bg-rose-500' : 'bg-indigo-500'}`}></div>
                </div>
              </div>
            </div>

            {/* Volume Metric */}
            <div className="bg-slate-50 rounded-xl p-4 border border-slate-100">
              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center text-slate-700 font-semibold text-sm">
                  <Layers className="w-4 h-4 mr-2 text-slate-400" />
                  Volume
                </div>
                <span className="font-mono text-xs font-bold text-slate-600">{selectedUld.currentVolume} / {selectedUld.volume} m³</span>
              </div>
              <div className="relative pt-1">
                <div className="overflow-hidden h-2 text-xs flex rounded-full bg-slate-200">
                  <div style={{ width: `${volumePercent}%` }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-emerald-500"></div>
                </div>
              </div>
            </div>
          </div>

          {/* 3D Visualization Area */}
          <div className="flex-1 bg-slate-900 rounded-xl border border-slate-800 relative overflow-hidden min-h-[400px] flex items-center justify-center shadow-inner">
            
            {/* 3D Scene Simulation */}
            <div className="relative w-full h-full flex items-center justify-center perspective-[1000px]">
              
              {/* ULD Container */}
              <div className={`relative w-64 h-64 transition-all duration-500 transform-style-3d rotate-x-[-15deg] rotate-y-[35deg] ${displayMode === 'wireframe' ? 'opacity-50' : ''}`}>
                
                {/* Back Wall */}
                <div className={`absolute inset-0 border-2 ${getUldMaterial(displayMode, 'back')} transform translate-z-[-128px]`}></div>
                {/* Left Wall */}
                <div className={`absolute inset-0 border-2 ${getUldMaterial(displayMode, 'side')} transform -rotate-y-90 translate-z-[128px]`}></div>
                {/* Bottom Floor */}
                <div className={`absolute inset-0 border-2 ${getUldMaterial(displayMode, 'floor')} transform rotate-x-90 translate-z-[128px]`}>
                  {/* Floor Grid */}
                  <div className="w-full h-full opacity-20" style={{ backgroundImage: 'linear-gradient(#000 1px, transparent 1px), linear-gradient(90deg, #000 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
                </div>
                
                {/* Packages inside ULD */}
                <div className="absolute bottom-0 left-0 w-full h-full transform-style-3d">
                  {/* Standard Box */}
                  <div className={`absolute bottom-0 left-4 w-20 h-20 transform translate-z-[40px] ${getPackageMaterial(displayMode, 'bg-amber-500')}`}>
                    <div className="absolute inset-0 border border-black/20 flex items-center justify-center"><Package className="w-6 h-6 text-black/20" /></div>
                  </div>
                  {/* Euro Pallet Base */}
                  <div className={`absolute bottom-0 right-4 w-32 h-6 transform translate-z-[0px] ${getPackageMaterial(displayMode, 'bg-blue-800')}`}></div>
                  {/* Cargo on Pallet */}
                  <div className={`absolute bottom-6 right-4 w-32 h-24 transform translate-z-[0px] ${getPackageMaterial(displayMode, 'bg-blue-500')}`}>
                    <div className="absolute inset-0 border border-black/20 flex items-center justify-center"><Layers className="w-8 h-8 text-black/20" /></div>
                  </div>
                  {/* Drum */}
                  <div className={`absolute bottom-0 left-32 w-16 h-24 rounded-full transform translate-z-[80px] ${getPackageMaterial(displayMode, 'bg-emerald-500')}`}></div>
                </div>

                {/* Front Wall (Transparent/Wireframe) */}
                <div className={`absolute inset-0 border-2 border-slate-400/50 transform translate-z-[128px] ${displayMode === 'solid' || displayMode === 'realistic' ? 'bg-blue-500/10 backdrop-blur-[2px]' : ''}`}></div>
                {/* Right Wall (Transparent/Wireframe) */}
                <div className={`absolute inset-0 border-2 border-slate-400/50 transform rotate-y-90 translate-z-[128px] ${displayMode === 'solid' || displayMode === 'realistic' ? 'bg-blue-500/10 backdrop-blur-[2px]' : ''}`}></div>
              </div>

            </div>

            {/* Controls Overlay */}
            <div className="absolute bottom-4 right-4 flex space-x-2">
              <button className="p-2 bg-slate-800/80 hover:bg-slate-700 text-white rounded-lg backdrop-blur-sm transition-colors border border-slate-600">
                <Eye className="w-5 h-5" />
              </button>
              <button className="p-2 bg-slate-800/80 hover:bg-slate-700 text-white rounded-lg backdrop-blur-sm transition-colors border border-slate-600">
                <Maximize className="w-5 h-5" />
              </button>
            </div>
            
            {/* Legend Overlay */}
            <div className="absolute top-4 left-4 bg-slate-800/80 backdrop-blur-sm border border-slate-600 rounded-lg p-3">
              <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Load Legend</div>
              <div className="space-y-1.5">
                <div className="flex items-center text-xs text-slate-300"><div className="w-2 h-2 rounded-full bg-amber-500 mr-2"></div> Standard Box</div>
                <div className="flex items-center text-xs text-slate-300"><div className="w-2 h-2 rounded-full bg-blue-500 mr-2"></div> Palletized Cargo</div>
                <div className="flex items-center text-xs text-slate-300"><div className="w-2 h-2 rounded-full bg-emerald-500 mr-2"></div> Liquid Drum</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Helper functions for materials based on display mode
function getUldMaterial(mode: string, part: string) {
  if (mode === 'wireframe') return 'border-slate-500 bg-transparent';
  
  if (mode === 'solid') {
    return 'border-slate-400 bg-slate-200';
  }
  
  // Realistic mode (Metal textures)
  if (part === 'floor') {
    return 'border-slate-600 bg-slate-300 bg-[url("https://www.transparenttextures.com/patterns/brushed-alum.png")]';
  }
  return 'border-slate-400 bg-slate-200 bg-[url("https://www.transparenttextures.com/patterns/brushed-alum-dark.png")] shadow-[inset_0_0_50px_rgba(0,0,0,0.2)]';
}

function getPackageMaterial(mode: string, baseColor: string) {
  if (mode === 'wireframe') return `border-2 border-${baseColor.replace('bg-', '')} bg-transparent`;
  
  if (mode === 'solid') return `${baseColor} border border-black/20`;
  
  // Realistic mode (Shadows, gradients)
  return `${baseColor} border border-black/30 shadow-[inset_-5px_-5px_15px_rgba(0,0,0,0.3),_5px_5px_15px_rgba(0,0,0,0.5)]`;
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
