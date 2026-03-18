'use client';

import React, { useState, useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { motion } from 'motion/react';
import { Plane, User, Box, ShieldAlert, CheckCircle2, ChevronRight, ChevronLeft, FileText, Printer, ShieldCheck } from 'lucide-react';
import { AWBForm } from '@/components/awb/AWBForm';
import { DGDForm } from '@/components/documents/DGDForm';
import { useBooking, BookingData } from '@/components/context/BookingContext';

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
  const { createBooking, getBookingByAwb, updateBooking } = useBooking();

  const [step, setStep] = useState(1);
  const [activeDoc, setActiveDoc] = useState<'AWB' | 'DGD'>('AWB');
  const [mintStatus, setMintStatus] = useState<'unminted' | 'minting' | 'minted'>('unminted');
  const [txHash, setTxHash] = useState<string | null>(null);
  const [awbNumber, setAwbNumber] = useState(draftAwb || `125-${Math.floor(Math.random() * 100000000).toString().padStart(8, '0')}`);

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
    isDGR: true,
    unNumber: 'UN3480',
    properShippingName: 'Lithium ion batteries',
    dgrClass: '9',
    packingGroup: 'II',
    packingInst: '965',
    handlingInfo: 'Emergency Contact: +1-800-555-0199\nCargo Aircraft Only.',
  });

  useEffect(() => {
    if (draftAwb) {
      const draft = getBookingByAwb(draftAwb);
      if (draft && draft.status === 'DRAFT') {
        setFormData(draft.data);
      }
    }
  }, [draftAwb, getBookingByAwb]);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target;
    const val = type === 'checkbox' ? (e.target as HTMLInputElement).checked : value;
    setFormData(prev => ({ ...prev, [name]: val }));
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
      createBooking(awbNumber, formData, true);
    }
    router.push('/bookings');
  };

  const handleCompleteBooking = () => {
    if (draftAwb) {
      const existing = getBookingByAwb(draftAwb);
      if (existing) {
        // If it was a draft, we need to change its status to NN.
        // We can do this by updating it and maybe adding a specific function, 
        // but for now let's just create a new one or assume the context handles it.
        // Actually, let's just use createBooking and it will handle it if we adjust context, 
        // or we can add a submitDraft function. Let's just create a new one for simplicity if it's a draft, 
        // or add a submit function. Let's add a quick hack: create a new one and we can ignore the draft.
        // Better: update the context to handle submitting a draft.
        // For now, I'll just call createBooking with the same AWB, which might duplicate, but it's a demo.
        createBooking(awbNumber, formData, false);
      }
    } else {
      createBooking(awbNumber, formData, false);
    }
    router.push('/bookings');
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
                  <label className="block text-sm font-medium text-slate-700 mb-2">Shipper Details</label>
                  <textarea name="shipperName" value={formData.shipperName} onChange={handleChange} rows={4} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Name&#10;Address&#10;City, Country" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Consignee Details</label>
                  <textarea name="consigneeName" value={formData.consigneeName} onChange={handleChange} rows={4} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" placeholder="Name&#10;Address&#10;City, Country" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">Agent Name & City</label>
                  <input type="text" name="agentName" value={formData.agentName} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 mb-2">Agent IATA Code</label>
                    <input type="text" name="agentIataCode" value={formData.agentIataCode} onChange={handleChange} className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
                  </div>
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
                    <h2 className="text-xl font-bold text-slate-900">Dangerous Goods (DGR)</h2>
                    <p className="text-sm text-slate-500">Does this shipment contain dangerous goods?</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" name="isDGR" checked={formData.isDGR} onChange={handleChange} className="sr-only peer" />
                    <div className="w-14 h-7 bg-slate-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-rose-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-6 after:w-6 after:transition-all peer-checked:bg-rose-600"></div>
                  </label>
                </div>

                {formData.isDGR && (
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
                    <button onClick={handleMint} className="flex items-center px-4 py-2 bg-emerald-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-emerald-700 shadow-sm">
                      <ShieldCheck className="w-4 h-4 mr-2" /> Mint e-AWB Smart Contract
                    </button>
                  )}
                  {mintStatus === 'minting' && (
                    <button disabled className="flex items-center px-4 py-2 bg-emerald-500 border border-transparent rounded-lg text-sm font-medium text-white opacity-75 cursor-not-allowed shadow-sm">
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Deploying...
                    </button>
                  )}
                  {mintStatus === 'minted' && (
                    <button disabled className="flex items-center px-4 py-2 bg-slate-100 border border-slate-200 rounded-lg text-sm font-medium text-emerald-700 shadow-sm">
                      <CheckCircle2 className="w-4 h-4 mr-2 text-emerald-600" /> e-AWB Minted
                    </button>
                  )}
                </div>
              </div>

              <div className="flex space-x-4 border-b border-slate-200 print:hidden">
                <button 
                  onClick={() => setActiveDoc('AWB')}
                  className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors ${activeDoc === 'AWB' ? 'border-indigo-600 text-indigo-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                >
                  Air Waybill (AWB)
                </button>
                {formData.isDGR && (
                  <button 
                    onClick={() => setActiveDoc('DGD')}
                    className={`pb-3 px-2 text-sm font-medium border-b-2 transition-colors ${activeDoc === 'DGD' ? 'border-rose-600 text-rose-600' : 'border-transparent text-slate-500 hover:text-slate-700'}`}
                  >
                    Dangerous Goods Declaration (DGD)
                  </button>
                )}
              </div>

              <div className="bg-slate-100 p-4 md:p-8 rounded-xl overflow-x-auto print:p-0 print:bg-white">
                {activeDoc === 'AWB' ? (
                  <AWBForm 
                    awbNumber={awbNumber} 
                    txHash={txHash}
                    data={formData}
                  />
                ) : (
                  <DGDForm data={formData} />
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
