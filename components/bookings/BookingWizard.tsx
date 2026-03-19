'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
import { Plane, User, Box, ShieldAlert, CheckCircle2, ChevronRight, ChevronLeft, FileText, Printer, ShieldCheck } from 'lucide-react';
import { AWBForm } from '@/components/awb/AWBForm';
import { DGDForm } from '@/components/documents/DGDForm';
import { CSDForm } from '@/components/documents/CSDForm';
import { useBooking, BookingData } from '@/components/context/BookingContext';
import { useParties } from '@/components/context/PartyContext';
import { useAwb } from '@/components/context/AwbContext';

const STEPS = [
  { id: 1, title: 'Routing', icon: <Plane className="w-5 h-5" /> },
  { id: 2, title: 'Parties', icon: <User className="w-5 h-5" /> },
  { id: 3, title: 'Cargo & DGR', icon: <ShieldAlert className="w-5 h-5" /> },
  { id: 4, title: 'Documents', icon: <FileText className="w-5 h-5" /> },
];

export function BookingWizard() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const draftAwb = searchParams.get('draftAwb');
  const { createBooking, getBookingByAwb, updateBooking, updateStatus, role } = useBooking();
  const { parties } = useParties();
  const { getAvailableAwbs, assignAwbToBooking } = useAwb();

  const [step, setStep] = useState(1);
  const [activeDoc, setActiveDoc] = useState<'AWB' | 'DGD' | 'SPECIAL' | 'AVI' | 'CSD'>('AWB');
  const [mintStatus, setMintStatus] = useState<'unminted' | 'minting' | 'minted'>('unminted');
  const [txHash, setTxHash] = useState<string | null>(null);
  const availableAwbs = getAvailableAwbs();
  const [awbNumber, setAwbNumber] = useState(() => draftAwb || (availableAwbs.length > 0 ? availableAwbs[0].awbNumber : ''));

  const [formData, setFormData] = useState<BookingData>({
    origin: 'LHR',
    dest: 'JFK',
    date: '2026-03-20',
    flight: 'AC-101',
    firstCarrier: 'AC',
    shipperName: 'Global Logistics Ltd\n123 Cargo Way\nLondon, UK',
    consigneeName: 'Tech Imports Inc\n456 Receiver Blvd\nNew York, NY, USA',
    agentName: 'Fast Freight Forwarders',
    agentIataCode: '98-7 6543 21',
    accountingInfo: 'FREIGHT PREPAID',
    pieces: 5,
    weight: 120,
    natureOfGoods: 'Lithium ion batteries\nCONSOLIDATION',
    currency: 'USD',
    declaredValueCarriage: 'NVD',
    declaredValueCustoms: 'NCV',
    rateClass: 'Q',
    rateCharge: 4.50,
    cargoType: 'DGR',
    specialCargoCode: '',
    isDGR: true,
    unNumber: 'UN3480',
    properShippingName: 'Lithium ion batteries',
    dgrClass: '9',
    packingGroup: 'II',
    packingInst: '965',
    handlingInfo: 'Emergency Contact: +1-800-555-0199\nCargo Aircraft Only.',
    paperDocument: false,
    secureCargo: true,
    consolidation: false,
  });

  useEffect(() => {
    if (draftAwb) {
      const draft = getBookingByAwb(draftAwb);
      if (draft && draft.status === 'DRAFT') {
        // eslint-disable-next-line react-hooks/set-state-in-effect
        setFormData(draft.data);
      }
    }
  }, [draftAwb, getBookingByAwb]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    
    setFormData(prev => {
      const newData = { ...prev, [name]: val };
      if (name === 'cargoType') {
        newData.isDGR = val === 'DGR';
      }
      return newData;
    });
  };

  const handleNext = () => setStep(s => Math.min(s + 1, 4));
  const handlePrev = () => setStep(s => Math.max(s - 1, 1));

  const handleMint = () => {
    setMintStatus('minting');
    setTimeout(() => {
      setMintStatus('minted');
      setTxHash('0x' + Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join(''));
    }, 2500);
  };

  const handleSaveDraft = () => {
    if (draftAwb) {
      const existing = getBookingByAwb(draftAwb);
      if (existing) {
        updateBooking(existing.id, formData);
      }
    } else {
      const newId = createBooking(awbNumber, formData, true);
      assignAwbToBooking(newId, awbNumber, role);
    }
    router.push('/bookings');
  };

  const handleCompleteBooking = () => {
    if (draftAwb) {
      const existing = getBookingByAwb(draftAwb);
      if (existing) {
        updateBooking(existing.id, formData);
        updateStatus(existing.id, 'NN', 'Booking Requested (NN)', 'Booking request submitted to airline.');
      }
    } else {
      const newId = createBooking(awbNumber, formData, false);
      assignAwbToBooking(newId, awbNumber, role);
    }
    router.push('/bookings');
  };

  const handleTransmitFWB = () => {
    // Simulate transmitting FWB message
    setMintStatus('minting');
    
    setTimeout(() => {
      setMintStatus('minted');
      setTxHash('0x' + Array.from({length: 40}, () => Math.floor(Math.random()*16).toString(16)).join(''));
      
      // Update booking status to FMA (Acknowledged)
      if (draftAwb) {
        const existing = getBookingByAwb(draftAwb);
        if (existing) {
          updateBooking(existing.id, formData);
          updateStatus(existing.id, 'FMA', '(X)FWB Acknowledged (FMA)', 'Airline system acknowledged receipt of electronic Air Waybill data.');
        }
      } else {
        // If it wasn't a draft, we need to create it first, but since we are in step 4, 
        // it should have been created as a draft or NN when moving to this step if we wanted persistence.
        // For now, let's just create it as FMA directly if it doesn't exist.
        // In a real flow, the initial 'Next' from step 3 might create the 'NN' record.
        const newId = createBooking(awbNumber, formData, false); // Creates as NN
        assignAwbToBooking(newId, awbNumber, role);
        // Then immediately update to FMA
        updateStatus(newId, 'FMA', '(X)FWB Acknowledged (FMA)', 'Airline system acknowledged receipt of electronic Air Waybill data.');
      }
    }, 2500);
  };

  return (
    <div className="max-w-6xl mx-auto">
      {/* Stepper Header */}
      <div className="mb-8 print:hidden">
        <div className="flex items-center justify-between relative">
          <div className="absolute left-0 top-1/2 transform -translate-y-1/2 w-full h-1 bg-slate-200 z-0 rounded-full"></div>
          <div 
            className="absolute left-0 top-1/2 transform -translate-y-1/2 h-1 bg-indigo-600 z-0 rounded-full transition-all duration-500 ease-in-out"
            style={{ width: `${((step - 1) / (STEPS.length - 1)) * 100}%` }}
          ></div>
          
          {STEPS.map((s) => (
            <div key={s.id} className="relative z-10 flex flex-col items-center">
              <div className={`w-12 h-12 rounded-full flex items-center justify-center border-4 transition-colors duration-300 ${
                step >= s.id ? 'bg-indigo-600 border-indigo-100 text-white' : 'bg-white border-slate-200 text-slate-400'
              }`}>
                {step > s.id ? <CheckCircle2 className="w-6 h-6" /> : s.icon}
              </div>
              <span className={`mt-2 text-xs font-bold uppercase tracking-wider ${step >= s.id ? 'text-indigo-900' : 'text-slate-400'}`}>
                {s.title}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Form Content */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden print:border-none print:shadow-none">
        <div className="p-6 md:p-10 print:p-0">
          
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900">Flight & Routing</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-slate-700 mb-2">Air Waybill Number</label>
                  <select 
                    value={awbNumber} 
                    onChange={(e) => setAwbNumber(e.target.value)} 
                    className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 font-mono"
                  >
                    <option value="" disabled>Select an available AWB...</option>
                    {draftAwb && !availableAwbs.find(a => a.awbNumber === draftAwb) && (
                      <option value={draftAwb}>{draftAwb} (Draft)</option>
                    )}
                    {availableAwbs.map(awb => (
                      <option key={awb.id} value={awb.awbNumber}>{awb.awbNumber} ({awb.stockSource})</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Origin Airport (IATA)</label>
                  <input type="text" name="origin" value={formData.origin} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 uppercase" maxLength={3} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Destination Airport (IATA)</label>
                  <input type="text" name="dest" value={formData.dest} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 uppercase" maxLength={3} />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Departure Date</label>
                  <input type="date" name="date" value={formData.date} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Flight Number</label>
                  <select name="flight" value={formData.flight} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500">
                    <option value="AC-101">AC-101 (LHR → JFK)</option>
                    <option value="AC-205">AC-205 (LHR → DXB)</option>
                    <option value="AC-309">AC-309 (LHR → SIN)</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">First Carrier (IATA)</label>
                  <input type="text" name="firstCarrier" value={formData.firstCarrier} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 uppercase" maxLength={2} />
                </div>
              </div>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <h2 className="text-xl font-bold text-slate-900">Shipper & Consignee</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-slate-700">Shipper Details</label>
                    <select 
                      className="text-xs border border-slate-300 rounded px-2 py-1 bg-slate-50 text-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      onChange={(e) => {
                        const party = parties.find(p => p.id === e.target.value);
                        if (party) {
                          setFormData(prev => ({
                            ...prev,
                            shipperName: party.name,
                            shipperAddress: party.address,
                            shipperAccount: party.accountNumber || ''
                          }));
                        }
                      }}
                      defaultValue=""
                    >
                      <option value="" disabled>Select Shipper...</option>
                      {parties.filter(p => p.type === 'SHIPPER').map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  </div>
                  <input type="text" name="shipperName" value={formData.shipperName} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-t-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 border-b-0" placeholder="Shipper Name" />
                  <textarea name="shipperAddress" value={formData.shipperAddress || ''} onChange={handleChange} rows={3} className="w-full px-4 py-3 border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 border-b-0" placeholder="Address&#10;City, Country" />
                  <input type="text" name="shipperAccount" value={formData.shipperAccount || ''} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-b-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Account Number (Optional)" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-slate-700">Consignee Details</label>
                    <select 
                      className="text-xs border border-slate-300 rounded px-2 py-1 bg-slate-50 text-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      onChange={(e) => {
                        const party = parties.find(p => p.id === e.target.value);
                        if (party) {
                          setFormData(prev => ({
                            ...prev,
                            consigneeName: party.name,
                            consigneeAddress: party.address,
                            consigneeAccount: party.accountNumber || ''
                          }));
                        }
                      }}
                      defaultValue=""
                    >
                      <option value="" disabled>Select Consignee...</option>
                      {parties.filter(p => p.type === 'CONSIGNEE').map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  </div>
                  <input type="text" name="consigneeName" value={formData.consigneeName} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-t-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 border-b-0" placeholder="Consignee Name" />
                  <textarea name="consigneeAddress" value={formData.consigneeAddress || ''} onChange={handleChange} rows={3} className="w-full px-4 py-3 border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 border-b-0" placeholder="Address&#10;City, Country" />
                  <input type="text" name="consigneeAccount" value={formData.consigneeAccount || ''} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-b-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Account Number (Optional)" />
                </div>
                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="block text-sm font-medium text-slate-700">Agent Details</label>
                    <select 
                      className="text-xs border border-slate-300 rounded px-2 py-1 bg-slate-50 text-slate-600 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                      onChange={(e) => {
                        const party = parties.find(p => p.id === e.target.value);
                        if (party) {
                          setFormData(prev => ({
                            ...prev,
                            agentName: party.name,
                            agentIataCode: party.iataCode || ''
                          }));
                        }
                      }}
                      defaultValue=""
                    >
                      <option value="" disabled>Select Agent...</option>
                      {parties.filter(p => p.type === 'AGENT').map(p => (
                        <option key={p.id} value={p.id}>{p.name}</option>
                      ))}
                    </select>
                  </div>
                  <input type="text" name="agentName" value={formData.agentName} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-t-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 border-b-0" placeholder="Agent Name & City" />
                  <input type="text" name="agentIataCode" value={formData.agentIataCode} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-b-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Agent IATA Code" />
                </div>
                <div className="grid grid-cols-1 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Accounting Info</label>
                    <input type="text" name="accountingInfo" value={formData.accountingInfo} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                  </div>
                </div>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-8">
              <div>
                <h2 className="text-xl font-bold text-slate-900 mb-4">Cargo Details & Charges</h2>
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Total Pieces</label>
                    <input type="number" name="pieces" value={formData.pieces} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Gross Weight (kg)</label>
                    <input type="number" name="weight" value={formData.weight} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                  </div>
                  <div className="md:col-span-2">
                    <label className="block text-sm font-medium text-slate-700 mb-2">Nature of Goods</label>
                    <input type="text" name="natureOfGoods" value={formData.natureOfGoods} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                  </div>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Currency</label>
                    <input type="text" name="currency" value={formData.currency} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 uppercase" maxLength={3} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Value (Carriage)</label>
                    <input type="text" name="declaredValueCarriage" value={formData.declaredValueCarriage} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Value (Customs)</label>
                    <input type="text" name="declaredValueCustoms" value={formData.declaredValueCustoms} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Rate Class</label>
                    <input type="text" name="rateClass" value={formData.rateClass} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 uppercase" maxLength={1} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Rate/Charge</label>
                    <input type="number" name="rateCharge" value={formData.rateCharge} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" step="0.01" />
                  </div>
                </div>
              </div>

              <div className="border-t border-slate-200 pt-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">e-AWB & Security</h2>
                    <p className="text-sm text-slate-500">Configure electronic messaging and security declarations.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <label className="flex items-start space-x-3 cursor-pointer">
                      <input type="checkbox" name="paperDocument" checked={formData.paperDocument} onChange={handleChange} className="mt-1 w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500" />
                      <div>
                        <div className="font-bold text-slate-900">Accompanying Paper Document</div>
                        <div className="text-xs text-slate-500 mt-1">If checked, inserts EAP code. If unchecked, inserts EAW code.</div>
                      </div>
                    </label>
                  </div>
                  
                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <label className="flex items-start space-x-3 cursor-pointer">
                      <input type="checkbox" name="secureCargo" checked={formData.secureCargo} onChange={handleChange} className="mt-1 w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500" />
                      <div>
                        <div className="font-bold text-slate-900">Secure Cargo (e-CSD)</div>
                        <div className="text-xs text-slate-500 mt-1">Includes e-CSD data in OCI field of (X)FWB message.</div>
                      </div>
                    </label>
                  </div>

                  <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                    <label className="flex items-start space-x-3 cursor-pointer">
                      <input type="checkbox" name="consolidation" checked={formData.consolidation} onChange={handleChange} className="mt-1 w-4 h-4 text-indigo-600 rounded border-slate-300 focus:ring-indigo-500" />
                      <div>
                        <div className="font-bold text-slate-900">Consolidation</div>
                        <div className="text-xs text-slate-500 mt-1">Sends XFZB/FHL message for House Waybill data.</div>
                      </div>
                    </label>
                  </div>
                </div>

                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h2 className="text-xl font-bold text-slate-900">Cargo Type & Compliance</h2>
                    <p className="text-sm text-slate-500">Select the type of cargo to generate required compliance documents.</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                  <label className={`border rounded-xl p-4 cursor-pointer transition-all ${formData.cargoType === 'GENERAL' ? 'border-indigo-600 bg-indigo-50 ring-1 ring-indigo-600' : 'border-slate-200 hover:border-indigo-300'}`}>
                    <input type="radio" name="cargoType" value="GENERAL" checked={formData.cargoType === 'GENERAL'} onChange={handleChange} className="sr-only" />
                    <div className="font-bold text-slate-900 mb-1">General Cargo</div>
                    <div className="text-xs text-slate-500">Standard freight, no special handling.</div>
                  </label>
                  <label className={`border rounded-xl p-4 cursor-pointer transition-all ${formData.cargoType === 'DGR' ? 'border-rose-600 bg-rose-50 ring-1 ring-rose-600' : 'border-slate-200 hover:border-rose-300'}`}>
                    <input type="radio" name="cargoType" value="DGR" checked={formData.cargoType === 'DGR'} onChange={handleChange} className="sr-only" />
                    <div className="font-bold text-rose-900 mb-1">Dangerous Goods</div>
                    <div className="text-xs text-rose-700">Requires DGD and Acceptance List.</div>
                  </label>
                  <label className={`border rounded-xl p-4 cursor-pointer transition-all ${formData.cargoType === 'SPECIAL' ? 'border-amber-600 bg-amber-50 ring-1 ring-amber-600' : 'border-slate-200 hover:border-amber-300'}`}>
                    <input type="radio" name="cargoType" value="SPECIAL" checked={formData.cargoType === 'SPECIAL'} onChange={handleChange} className="sr-only" />
                    <div className="font-bold text-amber-900 mb-1">Special Cargo</div>
                    <div className="text-xs text-amber-700">PEF, PEP, CRT, ERT, etc.</div>
                  </label>
                  <label className={`border rounded-xl p-4 cursor-pointer transition-all ${formData.cargoType === 'AVI' ? 'border-emerald-600 bg-emerald-50 ring-1 ring-emerald-600' : 'border-slate-200 hover:border-emerald-300'}`}>
                    <input type="radio" name="cargoType" value="AVI" checked={formData.cargoType === 'AVI'} onChange={handleChange} className="sr-only" />
                    <div className="font-bold text-emerald-900 mb-1">Live Animals (AVI)</div>
                    <div className="text-xs text-emerald-700">IATA Live Animals Regulation.</div>
                  </label>
                </div>

                {formData.cargoType === 'DGR' && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="bg-rose-50 border border-rose-200 rounded-xl p-6 space-y-6">
                    <div className="flex items-center text-rose-800 font-bold mb-2">
                      <ShieldAlert className="w-5 h-5 mr-2" />
                      IATA DGR Declaration Required
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-rose-900 mb-1">UN Number</label>
                        <input type="text" name="unNumber" value={formData.unNumber} onChange={handleChange} className="w-full px-3 py-2 border border-rose-300 rounded focus:ring-rose-500 focus:border-rose-500 bg-white" placeholder="e.g. UN3480" />
                      </div>
                      <div className="md:col-span-3">
                        <label className="block text-xs font-bold text-rose-900 mb-1">Proper Shipping Name</label>
                        <input type="text" name="properShippingName" value={formData.properShippingName} onChange={handleChange} className="w-full px-3 py-2 border border-rose-300 rounded focus:ring-rose-500 focus:border-rose-500 bg-white" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-rose-900 mb-1">Class/Div</label>
                        <input type="text" name="dgrClass" value={formData.dgrClass} onChange={handleChange} className="w-full px-3 py-2 border border-rose-300 rounded focus:ring-rose-500 focus:border-rose-500 bg-white" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-rose-900 mb-1">Packing Group</label>
                        <input type="text" name="packingGroup" value={formData.packingGroup} onChange={handleChange} className="w-full px-3 py-2 border border-rose-300 rounded focus:ring-rose-500 focus:border-rose-500 bg-white" />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-rose-900 mb-1">Packing Inst.</label>
                        <input type="text" name="packingInst" value={formData.packingInst} onChange={handleChange} className="w-full px-3 py-2 border border-rose-300 rounded focus:ring-rose-500 focus:border-rose-500 bg-white" />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-rose-900 mb-1">Additional Handling Info</label>
                      <textarea name="handlingInfo" value={formData.handlingInfo} onChange={handleChange} rows={2} className="w-full px-3 py-2 border border-rose-300 rounded focus:ring-rose-500 focus:border-rose-500 bg-white" />
                    </div>
                  </motion.div>
                )}

                {formData.cargoType === 'SPECIAL' && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="bg-amber-50 border border-amber-200 rounded-xl p-6 space-y-6">
                    <div className="flex items-center text-amber-800 font-bold mb-2">
                      <Box className="w-5 h-5 mr-2" />
                      Special Cargo Details
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-amber-900 mb-1">Special Handling Code (e.g., PEF, PEP, CRT, ERT)</label>
                      <input type="text" name="specialCargoCode" value={formData.specialCargoCode || ''} onChange={handleChange} className="w-full md:w-1/2 px-3 py-2 border border-amber-300 rounded focus:ring-amber-500 focus:border-amber-500 bg-white uppercase" placeholder="e.g. PEF" />
                    </div>
                  </motion.div>
                )}

                {formData.cargoType === 'AVI' && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="bg-emerald-50 border border-emerald-200 rounded-xl p-6 space-y-6">
                    <div className="flex items-center text-emerald-800 font-bold mb-2">
                      <CheckCircle2 className="w-5 h-5 mr-2" />
                      Live Animals (AVI) Details
                    </div>
                    <p className="text-sm text-emerald-700">
                      This shipment will require an IATA Live Animals Acceptance Checklist.
                    </p>
                  </motion.div>
                )}
              </div>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
              <div className="flex justify-between items-center print:hidden">
                <h2 className="text-xl font-bold text-slate-900">Generated Documents</h2>
                <div className="flex space-x-2">
                  <button onClick={() => window.print()} className="flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm">
                    <Printer className="w-4 h-4 mr-2" /> Print Current Doc
                  </button>
                  
                  {mintStatus === 'unminted' && (
                    <button onClick={handleTransmitFWB} className="flex items-center px-4 py-2 bg-emerald-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-emerald-700 shadow-sm">
                      <ShieldCheck className="w-4 h-4 mr-2" /> Transmit (X)FWB Data
                    </button>
                  )}
                  {mintStatus === 'minting' && (
                    <button disabled className="flex items-center px-4 py-2 bg-emerald-500 border border-transparent rounded-lg text-sm font-medium text-white opacity-75 cursor-not-allowed shadow-sm">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Transmitting...
                    </button>
                  )}
                  {mintStatus === 'minted' && (
                    <button disabled className="flex items-center px-4 py-2 bg-slate-100 border border-slate-200 rounded-lg text-sm font-medium text-emerald-700 shadow-sm">
                      <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-600" /> (X)FWB Transmitted & Acknowledged (FMA)
                    </button>
                  )}
                </div>
              </div>

              <div className="flex space-x-4 border-b border-slate-200 print:hidden overflow-x-auto">
                <button 
                  onClick={() => setActiveDoc('AWB')}
                  className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeDoc === 'AWB' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                  Air Waybill (AWB)
                </button>
                {formData.secureCargo && (
                  <button 
                    onClick={() => setActiveDoc('CSD')}
                    className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeDoc === 'CSD' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                  >
                    e-CSD
                  </button>
                )}
                {formData.cargoType === 'DGR' && (
                  <button 
                    onClick={() => setActiveDoc('DGD')}
                    className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeDoc === 'DGD' ? 'border-rose-600 text-rose-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                  >
                    DGD & Acceptance List
                  </button>
                )}
                {formData.cargoType === 'SPECIAL' && (
                  <button 
                    onClick={() => setActiveDoc('SPECIAL')}
                    className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeDoc === 'SPECIAL' ? 'border-amber-600 text-amber-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                  >
                    Special Cargo Acceptance List
                  </button>
                )}
                {formData.cargoType === 'AVI' && (
                  <button 
                    onClick={() => setActiveDoc('AVI')}
                    className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors whitespace-nowrap ${activeDoc === 'AVI' ? 'border-emerald-600 text-emerald-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                  >
                    AVI Acceptance Checklist
                  </button>
                )}
              </div>

              <div className="bg-slate-100 p-4 md:p-8 rounded-xl overflow-x-auto print:p-0 print:bg-white">
                {activeDoc === 'AWB' && (
                  <AWBForm 
                    awbNumber={awbNumber} 
                    txHash={txHash}
                    data={formData}
                  />
                )}
                {activeDoc === 'CSD' && formData.secureCargo && (
                  <CSDForm 
                    awbNumber={awbNumber} 
                    data={formData}
                  />
                )}
                {activeDoc === 'DGD' && formData.cargoType === 'DGR' && (
                  <div className="space-y-8">
                    <DGDForm data={formData} />
                    <div className="bg-white p-8 border border-slate-200 shadow-sm max-w-4xl mx-auto">
                      <h3 className="text-xl font-bold text-center mb-6">DANGEROUS GOODS ACCEPTANCE CHECKLIST</h3>
                      <div className="space-y-4 text-sm">
                        <label className="flex items-start space-x-3 p-2 hover:bg-slate-50">
                          <input type="checkbox" className="mt-1" />
                          <span>The Shipper&apos;s Declaration is correctly completed and signed.</span>
                        </label>
                        <label className="flex items-start space-x-3 p-2 hover:bg-slate-50">
                          <input type="checkbox" className="mt-1" />
                          <span>Packages are in good condition and free from damage or leakage.</span>
                        </label>
                        <label className="flex items-start space-x-3 p-2 hover:bg-slate-50">
                          <input type="checkbox" className="mt-1" />
                          <span>All required hazard labels are correctly affixed.</span>
                        </label>
                        <label className="flex items-start space-x-3 p-2 hover:bg-slate-50">
                          <input type="checkbox" className="mt-1" />
                          <span>UN Number and Proper Shipping Name are marked on the package.</span>
                        </label>
                      </div>
                    </div>
                  </div>
                )}
                {activeDoc === 'SPECIAL' && formData.cargoType === 'SPECIAL' && (
                  <div className="bg-white p-8 border border-slate-200 shadow-sm max-w-4xl mx-auto min-h-[800px]">
                    <div className="text-center mb-8 border-b-2 border-slate-800 pb-4">
                      <h1 className="text-2xl font-bold uppercase">Special Cargo Acceptance List</h1>
                      <p className="text-sm font-bold mt-2">IATA Handling Code: {formData.specialCargoCode || 'N/A'}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-8 text-sm">
                      <div><span className="font-bold">AWB No:</span> {awbNumber}</div>
                      <div><span className="font-bold">Destination:</span> {formData.dest}</div>
                      <div><span className="font-bold">Pieces:</span> {formData.pieces}</div>
                      <div><span className="font-bold">Weight:</span> {formData.weight} kg</div>
                    </div>
                    <div className="space-y-4 text-sm">
                      <label className="flex items-start space-x-3 p-2 hover:bg-slate-50">
                        <input type="checkbox" className="mt-1" />
                        <span>Packaging is appropriate for the special cargo type ({formData.specialCargoCode}).</span>
                      </label>
                      <label className="flex items-start space-x-3 p-2 hover:bg-slate-50">
                        <input type="checkbox" className="mt-1" />
                        <span>Temperature requirements (if any) are clearly marked and verified.</span>
                      </label>
                      <label className="flex items-start space-x-3 p-2 hover:bg-slate-50">
                        <input type="checkbox" className="mt-1" />
                        <span>Special handling labels are affixed and visible.</span>
                      </label>
                    </div>
                  </div>
                )}
                {activeDoc === 'AVI' && formData.cargoType === 'AVI' && (
                  <div className="bg-white p-8 border border-slate-200 shadow-sm max-w-4xl mx-auto min-h-[800px]">
                    <div className="text-center mb-8 border-b-2 border-slate-800 pb-4">
                      <h1 className="text-2xl font-bold uppercase">IATA Live Animals Acceptance Checklist</h1>
                      <p className="text-sm mt-2">For use with the IATA Live Animals Regulations (LAR)</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4 mb-8 text-sm">
                      <div><span className="font-bold">AWB No:</span> {awbNumber}</div>
                      <div><span className="font-bold">Destination:</span> {formData.dest}</div>
                      <div><span className="font-bold">Species/Quantity:</span> {formData.natureOfGoods}</div>
                    </div>
                    <div className="space-y-4 text-sm">
                      <h3 className="font-bold text-lg mt-6 mb-2">1. Documentation</h3>
                      <label className="flex items-start space-x-3 p-2 hover:bg-slate-50">
                        <input type="checkbox" className="mt-1" />
                        <span>Shipper&apos;s Certification for Live Animals completed in duplicate.</span>
                      </label>
                      <label className="flex items-start space-x-3 p-2 hover:bg-slate-50">
                        <input type="checkbox" className="mt-1" />
                        <span>Health certificates and permits are attached and valid.</span>
                      </label>
                      
                      <h3 className="font-bold text-lg mt-6 mb-2">2. Container</h3>
                      <label className="flex items-start space-x-3 p-2 hover:bg-slate-50">
                        <input type="checkbox" className="mt-1" />
                        <span>Container complies with the specific IATA LAR requirement.</span>
                      </label>
                      <label className="flex items-start space-x-3 p-2 hover:bg-slate-50">
                        <input type="checkbox" className="mt-1" />
                        <span>Container is clean, leak-proof, and escape-proof.</span>
                      </label>
                      <label className="flex items-start space-x-3 p-2 hover:bg-slate-50">
                        <input type="checkbox" className="mt-1" />
                        <span>Adequate ventilation is provided on at least three sides.</span>
                      </label>

                      <h3 className="font-bold text-lg mt-6 mb-2">3. Labeling & Marking</h3>
                      <label className="flex items-start space-x-3 p-2 hover:bg-slate-50">
                        <input type="checkbox" className="mt-1" />
                        <span>&quot;LIVE ANIMALS&quot; label is attached to the container.</span>
                      </label>
                      <label className="flex items-start space-x-3 p-2 hover:bg-slate-50">
                        <input type="checkbox" className="mt-1" />
                        <span>&quot;THIS WAY UP&quot; labels are attached on all four sides.</span>
                      </label>
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}

        </div>
        
        {/* Footer Navigation */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex justify-between items-center print:hidden">
          <button 
            onClick={handlePrev}
            disabled={step === 1}
            className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-colors ${step === 1 ? 'text-slate-400 cursor-not-allowed' : 'text-slate-700 bg-white border border-slate-300 hover:bg-slate-50'}`}
          >
            <ChevronLeft className="w-4 h-4 mr-1" /> Back
          </button>
          
          {step < 4 ? (
            <button 
              onClick={handleNext}
              className="flex items-center px-6 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors shadow-sm"
            >
              Next Step <ChevronRight className="w-4 h-4 ml-1" />
            </button>
          ) : (
            <div className="flex space-x-3">
              <button 
                onClick={handleSaveDraft}
                className="flex items-center px-6 py-2 bg-slate-200 text-slate-800 rounded-lg text-sm font-medium hover:bg-slate-300 transition-colors shadow-sm"
              >
                <FileText className="w-4 h-4 mr-2" /> Save as Draft
              </button>
              <button 
                onClick={handleCompleteBooking}
                className="flex items-center px-6 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm"
              >
                <CheckCircle2 className="w-4 h-4 mr-2" /> Complete Booking
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
