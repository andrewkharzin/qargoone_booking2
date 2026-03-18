'use client';

import React, { useState } from 'react';
import { Box, Layers, Maximize, AlertTriangle, CheckCircle2, List, Plus, Trash2 } from 'lucide-react';
import { ThreeDUldVisualizer, Box3D, ULD } from '@/components/cargo/ThreeDUldVisualizer';

const IATA_ULDS: ULD[] = [
  // Lower Deck Containers
  { id: 'AKE', name: 'AKE (LD3) Half-Size', type: 'Container', maxWeight: 1588, w: 156, d: 153, h: 163, contour: 'lower-half', volume: 4.5 },
  { id: 'AKC', name: 'AKC (LD1) Half-Size', type: 'Container', maxWeight: 1588, w: 156, d: 153, h: 163, contour: 'lower-half', volume: 4.9 },
  { id: 'DPE', name: 'DPE (LD2) Half-Size', type: 'Container', maxWeight: 1225, w: 119, d: 153, h: 163, contour: 'lower-half', volume: 3.5 },
  { id: 'ALP', name: 'ALP (LD4) Rectangular', type: 'Container', maxWeight: 2449, w: 244, d: 153, h: 163, contour: 'custom-0-0', volume: 5.7 },
  { id: 'ALF', name: 'ALF (LD6) Full-Size', type: 'Container', maxWeight: 3175, w: 318, d: 153, h: 163, contour: 'lower-full', volume: 8.9 },
  { id: 'DQF', name: 'DQF (LD8) Full-Size', type: 'Container', maxWeight: 2450, w: 318, d: 153, h: 163, contour: 'lower-full', volume: 7.1 },
  { id: 'AAP', name: 'AAP (LD9) Full-Size', type: 'Container', maxWeight: 6033, w: 318, d: 224, h: 163, contour: 'lower-full', volume: 10.8 },
  { id: 'ALP-11', name: 'ALP (LD11) Rectangular', type: 'Container', maxWeight: 3176, w: 318, d: 153, h: 163, contour: 'custom-0-0', volume: 7.2 },
  { id: 'AAF', name: 'AAF (LD26) Full-Size', type: 'Container', maxWeight: 6033, w: 318, d: 224, h: 163, contour: 'lower-full', volume: 13.3 },
  { id: 'AAU', name: 'AAU (LD29) Full-Size', type: 'Container', maxWeight: 6033, w: 318, d: 224, h: 163, contour: 'lower-full', volume: 14.4 },
  { id: 'AMU', name: 'AMU (LD39) Full-Size', type: 'Container', maxWeight: 6804, w: 318, d: 244, h: 163, contour: 'lower-full', volume: 15.9 },
  
  // Main Deck Containers
  { id: 'AMA', name: 'AMA (M1) 10ft', type: 'Container', maxWeight: 6804, w: 318, d: 244, h: 244, contour: 'main-deck', volume: 17.5 },
  { id: 'AGA', name: 'AGA 20ft Container', type: 'Container', maxWeight: 11340, w: 606, d: 244, h: 244, contour: 'main-deck', volume: 33.7 },
  { id: 'AMD', name: 'AMD (M1H)', type: 'Container', maxWeight: 6800, w: 318, d: 244, h: 300, contour: 'main-deck', volume: 21.1 },
  
  // Pallets
  { id: 'PLA', name: 'PLA Half Pallet', type: 'Pallet', maxWeight: 3175, w: 318, d: 153, h: 163, contour: 'lower-full', volume: 7.2 },
  { id: 'PNA', name: 'PNA Half Pallet', type: 'Pallet', maxWeight: 3175, w: 244, d: 153, h: 163, contour: 'lower-full', volume: 5.7 },
  { id: 'PAG', name: 'PAG Pallet (Main/Lower)', type: 'Pallet', maxWeight: 6804, w: 318, d: 224, h: 163, contour: 'lower-full', volume: 10.5 },
  { id: 'PMC', name: 'PMC Pallet (Main/Lower)', type: 'Pallet', maxWeight: 6804, w: 318, d: 244, h: 163, contour: 'lower-full', volume: 11.5 },
  { id: 'PMC-MD', name: 'PMC Pallet (Main Deck)', type: 'Pallet', maxWeight: 6804, w: 318, d: 244, h: 300, contour: 'main-deck', volume: 21.2 },
  { id: 'PGA', name: 'PGA 20ft Pallet (Main Deck)', type: 'Pallet', maxWeight: 13608, w: 606, d: 244, h: 300, contour: 'main-deck', volume: 33.7 },
];

interface CargoItem {
  id: string;
  label: string;
  shape: 'box' | 'cylinder';
  l: number;
  w: number;
  h: number;
  weight: number;
  qty: number;
  stackable: boolean;
  fragile: boolean;
  dgr: boolean;
}

const IATA_CONTOURS = [
  { id: 'lower-half', name: 'Lower Deck Half (LD3)' },
  { id: 'lower-full', name: 'Lower Deck Full (LD6/LD9)' },
  { id: 'main-deck', name: 'Main Deck Standard' },
  { id: 'Q5', name: 'Q5 Contour (Main Deck)' },
  { id: 'Q6', name: 'Q6 Contour (Main Deck)' },
  { id: 'Q7', name: 'Q7 Contour (Main Deck)' },
  { id: 'F', name: 'F Contour (Lower Deck)' },
  { id: 'custom', name: 'Custom Contour...' }
];

export default function UldPlanningPage() {
  const [selectedUldId, setSelectedUldId] = useState('AKE');
  const [selectedContour, setSelectedContour] = useState('lower-half');
  const [customContourCutW, setCustomContourCutW] = useState(15);
  const [customContourCutH, setCustomContourCutH] = useState(25);
  const [cargoItems, setCargoItems] = useState<CargoItem[]>([]);
  const [packedBoxes, setPackedBoxes] = useState<Box3D[]>([]);
  const [unpackedBoxes, setUnpackedBoxes] = useState<any[]>([]);
  const [currentWeight, setCurrentWeight] = useState(0);
  const [currentVolume, setCurrentVolume] = useState(0);
  const [viewMode, setViewMode] = useState<'wireframe' | 'solid' | 'realistic'>('solid');

  const [customUlds, setCustomUlds] = useState<ULD[]>([]);
  const [showCustomUld, setShowCustomUld] = useState(false);
  const [newUld, setNewUld] = useState({ name: 'Custom ULD', type: 'Container', maxWeight: 3000, w: 200, d: 150, h: 160 });

  // Form State
  const [formData, setFormData] = useState<{
    label: string; shape: 'box' | 'cylinder'; l: number; w: number; h: number; diameter: number; weight: number; qty: number; stackable: boolean; fragile: boolean; dgr: boolean;
  }>({
    label: 'Carton A',
    shape: 'box',
    l: 60, w: 40, h: 40,
    diameter: 40,
    weight: 25, qty: 1,
    stackable: true, fragile: false, dgr: false
  });

  const allUlds = [...IATA_ULDS, ...customUlds];
  const baseUld = allUlds.find(u => u.id === selectedUldId) || allUlds[0];
  const selectedUld = { 
    ...baseUld, 
    contour: selectedContour === 'custom' ? `custom-${customContourCutW}-${customContourCutH}` : selectedContour 
  };
  const weightPercent = Math.min(100, Math.round((currentWeight / selectedUld.maxWeight) * 100));
  const volumePercent = Math.min(100, Math.round((currentVolume / selectedUld.volume) * 100));
  const status = weightPercent > 100 ? 'overweight' : (weightPercent > 80 ? 'optimal' : 'underutilized');

  const handleAddCustomUld = () => {
    const uld: ULD = {
      id: `CUSTOM-${Math.random().toString(36).substr(2, 5).toUpperCase()}`,
      name: newUld.name,
      type: newUld.type,
      maxWeight: newUld.maxWeight,
      w: newUld.w,
      d: newUld.d,
      h: newUld.h,
      contour: selectedContour,
      volume: (newUld.w * newUld.d * newUld.h) / 1000000
    };
    setCustomUlds([...customUlds, uld]);
    setSelectedUldId(uld.id);
    setShowCustomUld(false);
  };

  const handleAddCargo = () => {
    const itemL = formData.shape === 'cylinder' ? formData.diameter : formData.l;
    const itemW = formData.shape === 'cylinder' ? formData.diameter : formData.w;
    setCargoItems([...cargoItems, { ...formData, l: itemL, w: itemW, id: Math.random().toString(36).substr(2, 9) }]);
  };

  const handleRemoveCargo = (id: string) => {
    setCargoItems(cargoItems.filter(c => c.id !== id));
  };

  const getColor = (item: any) => {
    if (item.dgr) return '#ef4444'; // Red for DGR
    if (item.fragile) return '#f97316'; // Orange for Fragile
    if (!item.stackable) return '#eab308'; // Yellow for Non-stackable
    
    return '#94a3b8'; // Slate-400 for Standard Cargo
  };

  const handlePack = () => {
    // 1. Expand quantities
    let itemsToPack: any[] = [];
    cargoItems.forEach(item => {
      for(let i=0; i<item.qty; i++) {
        itemsToPack.push({...item, id: `${item.id}-${i}`});
      }
    });

    // 2. Sort: Heavy/Large first. Fragile/Non-stackable last.
    itemsToPack.sort((a, b) => {
      if (a.fragile !== b.fragile) return a.fragile ? 1 : -1;
      if (a.stackable !== b.stackable) return a.stackable ? -1 : 1;
      const volA = a.l * a.w * a.h;
      const volB = b.l * b.w * b.h;
      return volB - volA; // Descending volume
    });

    let packed: Box3D[] = [];
    let unpacked: any[] = [];
    let calcWeight = 0;
    let calcVolume = 0;

    // 3D Height Map Packer Heuristic
    // Grid size 10cm
    const GRID_SIZE = 10;
    const gridW = Math.ceil(selectedUld.w / GRID_SIZE);
    const gridD = Math.ceil(selectedUld.d / GRID_SIZE);
    
    // heightMap[x][z] stores the current height at that grid cell
    const heightMap: number[][] = Array(gridW).fill(0).map(() => Array(gridD).fill(0));

    itemsToPack.forEach(item => {
      if (calcWeight + item.weight > selectedUld.maxWeight) {
        unpacked.push(item);
        return;
      }

      let itemH = item.h;
      
      // Try both orientations (L x W and W x L)
      const orientations = [
        { w: item.l, d: item.w },
        { w: item.w, d: item.l }
      ];

      let placed = false;
      let bestY = Infinity;
      let bestX = -1;
      let bestZ = -1;
      let bestOrientation = orientations[0];

      for (const orient of orientations) {
        let iW = orient.w;
        let iD = orient.d;
        let cellsW = Math.ceil(iW / GRID_SIZE);
        let cellsD = Math.ceil(iD / GRID_SIZE);

        for (let x = 0; x <= gridW - cellsW; x++) {
          for (let z = 0; z <= gridD - cellsD; z++) {
            // Find max height in this area
            let maxY = 0;
            for (let cx = x; cx < x + cellsW; cx++) {
              for (let cz = z; cz < z + cellsD; cz++) {
                if (heightMap[cx][cz] > maxY) {
                  maxY = heightMap[cx][cz];
                }
              }
            }

            // Check if it fits within ULD height
            if (maxY + itemH <= selectedUld.h) {
              // IATA Contour Checks
              let fitsContour = true;
              let realX = x * GRID_SIZE;
              let realY = maxY; // Bottom of the box
              let topY = realY + itemH; // Top of the box
              
              let cutWPercent = 0;
              let cutHPercent = 0;
              let contourType = selectedUld.contour;

              if (contourType.startsWith('custom-')) {
                const parts = contourType.split('-');
                cutWPercent = Number(parts[1]) / 100;
                cutHPercent = Number(parts[2]) / 100;
                contourType = 'custom';
              }

              if (contourType === 'main-deck' || contourType === 'Q5' || contourType === 'Q6' || contourType === 'Q7') {
                // Main deck contours typically have top corner cuts
                cutWPercent = contourType === 'Q5' ? 0.10 : contourType === 'Q6' ? 0.15 : contourType === 'Q7' ? 0.20 : 0.15;
                cutHPercent = contourType === 'Q5' ? 0.20 : contourType === 'Q6' ? 0.25 : contourType === 'Q7' ? 0.30 : 0.25;
                
                const cutW = selectedUld.w * cutWPercent;
                const cutH = selectedUld.h * cutHPercent;
                
                // Left top cut
                if (realX < cutW && topY > (cutH / cutW) * realX + (selectedUld.h - cutH)) {
                  fitsContour = false;
                }
                
                // Right top cut
                if (realX + iW > selectedUld.w - cutW && topY > -(cutH / cutW) * (realX + iW - selectedUld.w) + (selectedUld.h - cutH)) {
                  fitsContour = false;
                }
              }
              else if (contourType === 'lower-half') {
                const cutW = selectedUld.w * 0.24;
                const cutH = selectedUld.h * 0.35;
                
                // Left bottom cut
                if (realX < cutW && realY < -(cutH / cutW) * realX + cutH) {
                  fitsContour = false;
                }
              }
              else if (contourType === 'lower-full' || contourType === 'lower-deck' || contourType === 'F') {
                const cutW = selectedUld.w * 0.11;
                const cutH = selectedUld.h * 0.35;
                
                // Left bottom cut
                if (realX < cutW && realY < -(cutH / cutW) * realX + cutH) {
                  fitsContour = false;
                }
                
                // Right bottom cut
                if (realX + iW > selectedUld.w - cutW && realY < (cutH / cutW) * (realX + iW - (selectedUld.w - cutW))) {
                  fitsContour = false;
                }
              }
              else if (contourType === 'custom') {
                const cutW = selectedUld.w * cutWPercent;
                const cutH = selectedUld.h * cutHPercent;
                
                // Apply custom cuts to top corners (assuming main deck style for custom)
                if (realX < cutW && topY > (cutH / cutW) * realX + (selectedUld.h - cutH)) {
                  fitsContour = false;
                }
                if (realX + iW > selectedUld.w - cutW && topY > -(cutH / cutW) * (realX + iW - selectedUld.w) + (selectedUld.h - cutH)) {
                  fitsContour = false;
                }
              }

              if (fitsContour) {
                if (maxY < bestY) {
                  bestY = maxY;
                  bestX = x;
                  bestZ = z;
                  bestOrientation = orient;
                }
              }
            }
          }
        }
      }

      if (bestX !== -1) {
        let iW = bestOrientation.w;
        let iD = bestOrientation.d;
        let cellsW = Math.ceil(iW / GRID_SIZE);
        let cellsD = Math.ceil(iD / GRID_SIZE);
        
        let realX = bestX * GRID_SIZE;
        let realZ = bestZ * GRID_SIZE;

        packed.push({
          id: item.id,
          label: item.label,
          x: realX, y: bestY, z: realZ,
          w: iW, h: itemH, d: iD,
          color: getColor(item),
          fragile: item.fragile,
          dgr: item.dgr,
          stackable: item.stackable,
          shape: item.shape
        });

        // Update height map
        let newHeight = item.stackable ? bestY + itemH : selectedUld.h; // If not stackable, max out height
        for (let cx = bestX; cx < bestX + cellsW; cx++) {
          for (let cz = bestZ; cz < bestZ + cellsD; cz++) {
            heightMap[cx][cz] = newHeight;
          }
        }

        calcWeight += item.weight;
        calcVolume += (iW * itemH * iD) / 1000000;
        placed = true;
      }

      if (!placed) unpacked.push(item);
    });

    setPackedBoxes(packed);
    setUnpackedBoxes(unpacked);
    setCurrentWeight(calcWeight);
    setCurrentVolume(calcVolume);
  };

  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">ULD Load Planning</h1>
          <p className="text-slate-500 text-sm mt-1">Interactive 3D visualization and capacity management.</p>
        </div>
        
        <div className="flex space-x-3">
          <div className="flex items-center bg-white border border-slate-200 rounded-lg p-1 shadow-sm">
            <button 
              onClick={() => setViewMode('wireframe')} 
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${viewMode === 'wireframe' ? 'bg-slate-100 text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Wireframe
            </button>
            <button 
              onClick={() => setViewMode('solid')} 
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${viewMode === 'solid' ? 'bg-slate-100 text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Solid
            </button>
            <button 
              onClick={() => setViewMode('realistic')} 
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors ${viewMode === 'realistic' ? 'bg-slate-100 text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
            >
              Realistic
            </button>
          </div>
          <button onClick={handlePack} className="flex items-center px-4 py-2 bg-indigo-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-indigo-700 shadow-sm transition-colors">
            <Box className="w-4 h-4 mr-2" />
            Auto-Pack Estimate
          </button>
        </div>
      </div>

          <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 h-[calc(100vh-180px)]">
            {/* Left Sidebar - Controls */}
            <div className="bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col overflow-hidden">
              <div className="px-4 py-3 border-b border-slate-200 bg-slate-50">
                <h2 className="font-semibold text-slate-800">Configuration</h2>
              </div>
              
              <div className="flex-1 overflow-y-auto p-4 space-y-6">
                {/* ULD Selector */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Select ULD Type</label>
                  <div className="flex space-x-2 mb-4">
                    <select 
                      value={selectedUldId}
                      onChange={(e) => {
                        const newUld = allUlds.find(u => u.id === e.target.value);
                        setSelectedUldId(e.target.value);
                        if (newUld) setSelectedContour(newUld.contour);
                      }}
                      className="flex-1 px-3 py-2 border border-slate-300 rounded-md text-sm focus:ring-indigo-500 focus:border-indigo-500"
                    >
                      {allUlds.map(u => (
                        <option key={u.id} value={u.id}>{u.name} ({u.type})</option>
                      ))}
                    </select>
                    <button onClick={() => setShowCustomUld(!showCustomUld)} className="px-3 py-2 bg-slate-100 border border-slate-300 rounded-md text-sm hover:bg-slate-200" title="Add Custom ULD">
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>

                  {showCustomUld && (
                    <div className="mb-4 p-3 bg-indigo-50 border border-indigo-100 rounded-md space-y-3">
                      <h4 className="text-xs font-bold text-indigo-800 uppercase">Create Custom ULD</h4>
                      <input type="text" placeholder="Name (e.g. Custom Box)" value={newUld.name} onChange={e => setNewUld({...newUld, name: e.target.value})} className="w-full px-2 py-1.5 border border-slate-300 rounded text-sm" />
                      <div className="grid grid-cols-2 gap-2">
                        <select value={newUld.type} onChange={e => setNewUld({...newUld, type: e.target.value})} className="w-full px-2 py-1.5 border border-slate-300 rounded text-sm">
                          <option value="Container">Container</option>
                          <option value="Pallet">Pallet</option>
                        </select>
                        <input type="number" placeholder="Max Weight (kg)" value={newUld.maxWeight} onChange={e => setNewUld({...newUld, maxWeight: Number(e.target.value)})} className="w-full px-2 py-1.5 border border-slate-300 rounded text-sm" />
                      </div>
                      <div className="grid grid-cols-3 gap-2">
                        <div><label className="text-[10px] text-slate-500">Width (cm)</label><input type="number" value={newUld.w} onChange={e => setNewUld({...newUld, w: Number(e.target.value)})} className="w-full px-2 py-1 border border-slate-300 rounded text-sm" /></div>
                        <div><label className="text-[10px] text-slate-500">Depth (cm)</label><input type="number" value={newUld.d} onChange={e => setNewUld({...newUld, d: Number(e.target.value)})} className="w-full px-2 py-1 border border-slate-300 rounded text-sm" /></div>
                        <div><label className="text-[10px] text-slate-500">Height (cm)</label><input type="number" value={newUld.h} onChange={e => setNewUld({...newUld, h: Number(e.target.value)})} className="w-full px-2 py-1 border border-slate-300 rounded text-sm" /></div>
                      </div>
                      <button onClick={handleAddCustomUld} className="w-full py-1.5 bg-indigo-600 text-white rounded text-sm font-medium hover:bg-indigo-700">Save & Select</button>
                    </div>
                  )}

                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Contour</label>
                  <select 
                    value={selectedContour}
                    onChange={(e) => setSelectedContour(e.target.value)}
                    className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:ring-indigo-500 focus:border-indigo-500"
                  >
                    {IATA_CONTOURS.map(c => (
                      <option key={c.id} value={c.id}>{c.name}</option>
                    ))}
                  </select>

                  {selectedContour === 'custom' && (
                    <div className="mt-3 grid grid-cols-2 gap-2 p-3 bg-slate-50 border border-slate-200 rounded-md">
                      <div>
                        <label className="block text-xs text-slate-500 mb-1">Cut Width (%)</label>
                        <input type="number" value={customContourCutW} onChange={e => setCustomContourCutW(Number(e.target.value))} className="w-full px-2 py-1 border border-slate-300 rounded text-sm" />
                      </div>
                      <div>
                        <label className="block text-xs text-slate-500 mb-1">Cut Height (%)</label>
                        <input type="number" value={customContourCutH} onChange={e => setCustomContourCutH(Number(e.target.value))} className="w-full px-2 py-1 border border-slate-300 rounded text-sm" />
                      </div>
                    </div>
                  )}
                </div>

                <hr className="border-slate-200" />

                {/* Predefined Packages */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Predefined Packages</label>
                  <div className="grid grid-cols-2 gap-2">
                    <button onClick={() => setFormData({ label: 'Standard Box', shape: 'box', l: 60, w: 40, h: 40, diameter: 40, weight: 25, qty: 1, stackable: true, fragile: false, dgr: false })} className="text-xs py-1.5 px-2 bg-slate-100 border border-slate-200 rounded hover:bg-slate-200 text-left truncate">📦 Standard Box</button>
                    <button onClick={() => setFormData({ label: 'Euro Pallet', shape: 'box', l: 120, w: 80, h: 100, diameter: 40, weight: 300, qty: 1, stackable: false, fragile: false, dgr: false })} className="text-xs py-1.5 px-2 bg-slate-100 border border-slate-200 rounded hover:bg-slate-200 text-left truncate">🏗️ Euro Pallet</button>
                    <button onClick={() => setFormData({ label: 'Liquid Drum', shape: 'cylinder', l: 60, w: 60, h: 90, diameter: 60, weight: 200, qty: 1, stackable: false, fragile: false, dgr: true })} className="text-xs py-1.5 px-2 bg-slate-100 border border-slate-200 rounded hover:bg-slate-200 text-left truncate">🛢️ Liquid Drum</button>
                    <button onClick={() => setFormData({ label: 'Odd-size Crate', shape: 'box', l: 150, w: 50, h: 80, diameter: 40, weight: 150, qty: 1, stackable: true, fragile: true, dgr: false })} className="text-xs py-1.5 px-2 bg-slate-100 border border-slate-200 rounded hover:bg-slate-200 text-left truncate">🪵 Odd-size Crate</button>
                    <button onClick={() => setFormData({ label: 'Temp Controlled', shape: 'box', l: 80, w: 60, h: 60, diameter: 40, weight: 80, qty: 1, stackable: true, fragile: true, dgr: false })} className="text-xs py-1.5 px-2 bg-slate-100 border border-slate-200 rounded hover:bg-slate-200 text-left truncate">❄️ Temp Controlled</button>
                  </div>
                </div>

                <hr className="border-slate-200" />

                {/* Cargo Input Form */}
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Add Cargo Piece</label>
                  <div className="space-y-3">
                    <input type="text" placeholder="Label (e.g. Carton A)" value={formData.label} onChange={e => setFormData({...formData, label: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm" />
                    
                    <select value={formData.shape} onChange={e => setFormData({...formData, shape: e.target.value as 'box' | 'cylinder'})} className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm mb-2">
                      <option value="box">Box / Carton</option>
                      <option value="cylinder">Cylinder (Barrel / Tube)</option>
                    </select>

                    {formData.shape === 'box' ? (
                      <div className="grid grid-cols-3 gap-2">
                        <div><label className="text-[10px] text-slate-500">Length (cm)</label><input type="number" value={formData.l} onChange={e => setFormData({...formData, l: Number(e.target.value)})} className="w-full px-2 py-1.5 border border-slate-300 rounded-md text-sm" /></div>
                        <div><label className="text-[10px] text-slate-500">Width (cm)</label><input type="number" value={formData.w} onChange={e => setFormData({...formData, w: Number(e.target.value)})} className="w-full px-2 py-1.5 border border-slate-300 rounded-md text-sm" /></div>
                        <div><label className="text-[10px] text-slate-500">Height (cm)</label><input type="number" value={formData.h} onChange={e => setFormData({...formData, h: Number(e.target.value)})} className="w-full px-2 py-1.5 border border-slate-300 rounded-md text-sm" /></div>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2">
                        <div><label className="text-[10px] text-slate-500">Diameter (cm)</label><input type="number" value={formData.diameter} onChange={e => setFormData({...formData, diameter: Number(e.target.value)})} className="w-full px-2 py-1.5 border border-slate-300 rounded-md text-sm" /></div>
                        <div><label className="text-[10px] text-slate-500">Height (cm)</label><input type="number" value={formData.h} onChange={e => setFormData({...formData, h: Number(e.target.value)})} className="w-full px-2 py-1.5 border border-slate-300 rounded-md text-sm" /></div>
                      </div>
                    )}
                    
                    <div className="grid grid-cols-2 gap-2">
                      <input type="number" placeholder="Weight (kg)" value={formData.weight} onChange={e => setFormData({...formData, weight: Number(e.target.value)})} className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm" />
                      <input type="number" placeholder="Qty" value={formData.qty} onChange={e => setFormData({...formData, qty: Number(e.target.value)})} className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm" />
                    </div>

                    <div className="flex space-x-4 pt-1">
                      <label className="flex items-center text-sm text-slate-700">
                        <input type="checkbox" checked={formData.stackable} onChange={e => setFormData({...formData, stackable: e.target.checked})} className="mr-2 rounded text-indigo-600" />
                        Stackable
                      </label>
                      <label className="flex items-center text-sm text-slate-700">
                        <input type="checkbox" checked={formData.fragile} onChange={e => setFormData({...formData, fragile: e.target.checked})} className="mr-2 rounded text-orange-500" />
                        Fragile
                      </label>
                      <label className="flex items-center text-sm text-slate-700">
                        <input type="checkbox" checked={formData.dgr} onChange={e => setFormData({...formData, dgr: e.target.checked})} className="mr-2 rounded text-rose-600" />
                        DGR
                      </label>
                    </div>

                    <button onClick={handleAddCargo} className="w-full py-2 bg-slate-100 border border-slate-300 rounded-md text-sm font-medium text-slate-700 hover:bg-slate-200 transition-colors flex items-center justify-center">
                      <Plus className="w-4 h-4 mr-1" /> Add to List
                    </button>
                  </div>
                </div>

                <hr className="border-slate-200" />

                {/* Cargo List */}
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-xs font-semibold text-slate-500 uppercase tracking-wider">Cargo List</label>
                    <span className="text-xs font-medium bg-slate-100 px-2 py-0.5 rounded-full">{cargoItems.length} items</span>
                  </div>
                  <div className="space-y-2 max-h-[200px] overflow-y-auto pr-1">
                    {cargoItems.map(item => (
                      <div key={item.id} className="flex justify-between items-center p-2 border border-slate-200 rounded-md bg-slate-50 text-sm">
                        <div>
                          <p className="font-medium text-slate-800">{item.label} <span className="text-slate-500 font-normal">x{item.qty}</span></p>
                          <p className="text-xs text-slate-500">
                            {item.shape === 'cylinder' ? `Ø${item.w} x ${item.h}cm` : `${item.l}x${item.w}x${item.h}cm`}, {item.weight}kg
                          </p>
                        </div>
                        <button onClick={() => handleRemoveCargo(item.id)} className="text-slate-400 hover:text-rose-500">
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    ))}
                    {cargoItems.length === 0 && (
                      <p className="text-sm text-slate-500 text-center py-4">No cargo added yet.</p>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Main Content - 3D View & Stats */}
            <div className="lg:col-span-3 flex flex-col gap-6">
              {/* Stats Row */}
              <div className="grid grid-cols-3 gap-6">
                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                  <div className="flex justify-between items-start">
                    <div>
                      <p className="text-sm font-medium text-slate-500">Selected ULD</p>
                      <h3 className="text-2xl font-mono font-bold text-slate-900 mt-1">{selectedUld.id}</h3>
                      <p className="text-xs text-slate-400 mt-1">{selectedUld.type} ({selectedUld.contour})</p>
                    </div>
                    <UldStatusBadge status={status} />
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                  <div className="flex items-center text-slate-700 font-semibold mb-2">
                    <Maximize className="w-4 h-4 mr-2 text-slate-400" />
                    Weight Utilization
                  </div>
                  <div className="flex items-end justify-between mb-2">
                    <span className="text-2xl font-bold text-slate-900">{currentWeight} <span className="text-sm font-medium text-slate-500">kg</span></span>
                    <span className="text-sm font-mono text-slate-400">Max: {selectedUld.maxWeight}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className={`h-full ${status === 'overweight' ? 'bg-rose-500' : 'bg-indigo-500'}`} style={{ width: `${weightPercent}%` }} />
                  </div>
                </div>

                <div className="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                  <div className="flex items-center text-slate-700 font-semibold mb-2">
                    <Layers className="w-4 h-4 mr-2 text-slate-400" />
                    Volume Utilization
                  </div>
                  <div className="flex items-end justify-between mb-2">
                    <span className="text-2xl font-bold text-slate-900">{currentVolume.toFixed(2)} <span className="text-sm font-medium text-slate-500">m³</span></span>
                    <span className="text-sm font-mono text-slate-400">Max: {selectedUld.volume}</span>
                  </div>
                  <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500" style={{ width: `${volumePercent}%` }} />
                  </div>
                </div>
              </div>

              {/* 3D Visualizer */}
              <div className="flex-1 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
                <div className="px-4 py-3 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
                  <h2 className="font-semibold text-slate-800 flex items-center">
                    <Box className="w-4 h-4 mr-2 text-indigo-600" />
                    3D Load Visualization
                  </h2>
                </div>
                
                <div className="flex-1 relative bg-slate-900 flex">
                  <div className="flex-1 relative">
                    <style dangerouslySetInnerHTML={{__html: `.transform-style-3d { transform-style: preserve-3d; }`}} />
                    <ThreeDUldVisualizer boxes={packedBoxes} uld={selectedUld} viewMode={viewMode} />

                    {/* Load Legend Overlay */}
                    <div className="absolute bottom-4 left-4 bg-slate-800/80 backdrop-blur-sm border border-slate-700 p-3 rounded-lg shadow-lg z-20">
                      <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Load Legend</h4>
                      <div className="flex flex-col space-y-2 text-xs font-medium text-slate-200">
                        <span className="flex items-center"><span className="w-3 h-3 bg-slate-400 mr-2 rounded-sm border border-slate-600"></span> Standard Cargo</span>
                        <span className="flex items-center"><span className="w-3 h-3 bg-yellow-500 mr-2 rounded-sm border border-yellow-600"></span> Non-Stackable</span>
                        <span className="flex items-center"><span className="w-3 h-3 bg-orange-500 mr-2 rounded-sm border border-orange-600"></span> Fragile</span>
                        <span className="flex items-center"><span className="w-3 h-3 bg-rose-500 mr-2 rounded-sm border border-rose-600"></span> DGR (Dangerous Goods)</span>
                      </div>
                    </div>
                    
                    {/* Unpacked Warning Panel */}
                    {unpackedBoxes.length > 0 && (
                      <div className="absolute top-4 right-4 w-64 bg-white/95 backdrop-blur rounded-lg border border-rose-200 shadow-lg p-4 z-20">
                        <div className="flex items-center text-rose-600 font-bold mb-2">
                          <AlertTriangle className="w-4 h-4 mr-2" />
                          {unpackedBoxes.length} Items Did Not Fit
                        </div>
                        <p className="text-xs text-slate-600 mb-2">These items exceed weight, volume, or contour limits.</p>
                        <div className="max-h-32 overflow-y-auto space-y-1">
                          {unpackedBoxes.map((item, i) => (
                            <div key={i} className="text-xs bg-rose-50 text-rose-800 px-2 py-1 rounded">
                              {item.label} ({item.weight}kg)
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Package Manifest Sidebar */}
                  <div className="w-64 bg-slate-800 border-l border-slate-700 flex flex-col text-slate-200 z-10">
                    <div className="p-3 border-b border-slate-700 font-semibold flex items-center justify-between">
                      <span>Package Manifest</span>
                      <span className="text-xs bg-slate-700 px-2 py-1 rounded">{packedBoxes.length} Items</span>
                    </div>
                    <div className="flex-1 overflow-y-auto p-2 space-y-2">
                      {packedBoxes.map((box, i) => (
                        <div key={i} className="bg-slate-700/50 p-2 rounded border border-slate-600/50 text-xs">
                          <div className="font-bold mb-1 flex justify-between">
                            <span>{box.label}</span>
                            <span className="text-slate-400">{box.weight}kg</span>
                          </div>
                          <div className="text-slate-400">
                            {box.l}x{box.w}x{box.h} cm
                          </div>
                          <div className="mt-1 flex gap-1">
                            {box.dgr && <span className="bg-rose-500/20 text-rose-300 px-1 rounded">DGR</span>}
                            {box.fragile && <span className="bg-orange-500/20 text-orange-300 px-1 rounded">FRG</span>}
                            {!box.stackable && <span className="bg-yellow-500/20 text-yellow-300 px-1 rounded">NST</span>}
                          </div>
                        </div>
                      ))}
                      {packedBoxes.length === 0 && (
                        <div className="text-center text-slate-500 py-4">
                          No items packed yet.
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
    </>
  );
}

function UldStatusBadge({ status }: { status: string }) {
  if (status === 'optimal') {
    return <span className="px-2.5 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full uppercase tracking-wide">Optimal</span>;
  }
  if (status === 'overweight') {
    return <span className="px-2.5 py-1 bg-rose-100 text-rose-800 text-xs font-bold rounded-full uppercase tracking-wide">Overweight</span>;
  }
  return <span className="px-2.5 py-1 bg-amber-100 text-amber-800 text-xs font-bold rounded-full uppercase tracking-wide">Underutilized</span>;
}

