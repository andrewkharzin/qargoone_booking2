import React, { useState, useRef } from 'react';
import { ShieldCheck, Link as LinkIcon, Printer, Globe, Plane } from 'lucide-react';
import { useReactToPrint } from 'react-to-print';

interface AWBFormProps {
  awbNumber?: string;
  isNew?: boolean;
  txHash?: string | null;
  data?: any;
}

export function AWBForm({ awbNumber = '', isNew = false, txHash = null, data }: AWBFormProps) {
  // A standard IATA AWB has a very specific layout.
  // We will recreate a digital version of this layout using CSS Grid.
  
  const printRef = useRef<HTMLDivElement>(null);
  
  const handlePrint = useReactToPrint({
    documentTitle: `AWB_${awbNumber || 'Document'}`,
  });

  const [formData, setFormData] = useState({
    awbPrefix: awbNumber.split('-')[0] || '125',
    awbSerial: awbNumber.split('-')[1] || '',
    airportOfDeparture: data?.origin || 'LHR',
    airportOfDestination: data?.dest || 'JFK',
    shipperName: data?.shipperName || 'Global Logistics Ltd\n123 Cargo Way\nLondon, UK',
    shipperAccount: '',
    consigneeName: data?.consigneeName || 'Tech Imports Inc\n456 Receiver Blvd\nNew York, NY, USA',
    consigneeAccount: '',
    issuingCarrierName: 'AeroNexus\nLondon Heathrow Airport',
    agentName: data?.agentName || 'Fast Freight Forwarders',
    agentIataCode: data?.agentIataCode || '98-7 6543 21',
    agentAccount: '',
    routingAndDestination: data?.dest || 'JFK',
    firstCarrier: data?.firstCarrier || 'AC',
    currency: data?.currency || 'USD',
    chgsCode: 'PP',
    wtVal: 'P',
    other: 'P',
    declaredValueCarriage: data?.declaredValueCarriage || 'NVD',
    declaredValueCustoms: data?.declaredValueCustoms || 'NCV',
    handlingInformation: data?.handlingInfo || 'DANGEROUS GOODS AS PER ATTACHED DGD\nKEEP COOL +2 TO +8 DEG C',
    pieces: data?.pieces?.toString() || '12',
    grossWeight: data?.weight?.toString() || '450.0',
    kgLb: 'K',
    rateClass: data?.rateClass || 'Q',
    commodityItemNo: '8471',
    chargeableWeight: data?.weight?.toString() || '450.0',
    rateCharge: data?.rateCharge?.toString() || '4.50',
    total: data?.totalAmount ? data.totalAmount.toFixed(2) : (data?.weight && data?.rateCharge ? ((data.weight * data.rateCharge) + (data.fuelSurcharge || 0) + (data.securitySurcharge || 0)).toFixed(2) : '2025.00'),
    natureOfGoods: data?.natureOfGoods || 'COMPUTER PARTS\nCONSOLIDATION AS PER MANIFEST',
    signatureShipper: 'John Doe',
    signatureCarrier: 'Jane Smith',
    dateExecuted: data?.date || '15-Mar-2026',
    placeExecuted: 'London',
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="relative">
      {/* Print Button - Only visible on screen */}
      <div className="absolute top-0 right-0 -mt-12 print:hidden z-10">
        <button 
          onClick={() => handlePrint({ contentRef: printRef })}
          className="flex items-center px-4 py-2 bg-blue-600 text-white rounded-lg shadow hover:bg-blue-700 transition-colors font-medium text-sm"
        >
          <Printer className="w-4 h-4 mr-2" />
          Print AWB
        </button>
      </div>

      <div ref={printRef} className="relative bg-white text-black p-8 shadow-2xl max-w-5xl w-full mx-auto font-sans text-xs border border-slate-300 print:shadow-none print:border-none print:p-0">
        
        {txHash && (
          <div className="absolute -top-6 -right-6 bg-emerald-50 border border-emerald-200 text-emerald-800 px-4 py-2 rounded-lg shadow-lg flex flex-col items-end print:static print:shadow-none print:border-none print:bg-transparent print:p-0 print:mb-4 print:items-start">
            <div className="flex items-center font-bold text-sm">
              <ShieldCheck className="w-4 h-4 mr-1 text-emerald-600" />
              Blockchain Verified e-AWB
            </div>
            <div className="flex items-center text-[10px] mt-1 text-emerald-600 font-mono">
              <LinkIcon className="w-3 h-3 mr-1" />
              {txHash}
            </div>
          </div>
        )}

        {/* Header Row */}
        <div className="flex justify-between items-start mb-4 border-b-2 border-black pb-2">
          <div className="flex space-x-4">
            <div className="font-mono text-lg font-bold">
              <input 
                type="text" 
                name="awbPrefix" 
                value={formData.awbPrefix} 
                onChange={handleChange} 
                className="w-12 border-b border-dashed border-slate-400 focus:outline-none focus:border-blue-500 bg-transparent" 
                maxLength={3}
              />
              <span className="mx-1">-</span>
              <input 
                type="text" 
                name="airportOfDeparture" 
                value={formData.airportOfDeparture} 
                onChange={handleChange} 
                className="w-12 border-b border-dashed border-slate-400 focus:outline-none focus:border-blue-500 bg-transparent text-center" 
                maxLength={3}
              />
              <span className="mx-1">-</span>
              <input 
                type="text" 
                name="awbSerial" 
                value={formData.awbSerial} 
                onChange={handleChange} 
                className="w-32 border-b border-dashed border-slate-400 focus:outline-none focus:border-blue-500 bg-transparent" 
                maxLength={8}
              />
            </div>
          </div>
          <div className="text-right flex flex-col items-end">
            <h2 className="text-xl font-bold tracking-widest uppercase">Air Waybill</h2>
            <p className="text-[10px] text-slate-600 mt-1">Issued by</p>
            
            {/* AeroNexus Logo */}
            <div className="flex items-center mt-1 mb-1">
              <div className="relative flex items-center justify-center w-8 h-8 mr-2">
                <Globe className="w-8 h-8 text-blue-600 absolute" strokeWidth={1.5} />
                <Plane className="w-5 h-5 text-slate-800 absolute transform -rotate-45 translate-x-1 -translate-y-1" strokeWidth={2} fill="currentColor" />
              </div>
              <div className="flex flex-col items-start">
                <span className="font-black text-lg tracking-tight text-blue-700 leading-none">Aero<span className="text-slate-700">Nexus</span></span>
              </div>
            </div>
            
            <p className="font-bold text-sm">AeroNexus</p>
          </div>
        </div>

        {/* Main Grid */}
        <div className="grid grid-cols-12 gap-0 border-2 border-black">
          
          {/* Row 1: Shipper */}
          <div className="col-span-6 border-r border-b border-black p-1 flex flex-col h-24">
            <div className="flex justify-between">
              <span className="text-[9px] font-bold">Shipper&apos;s Name and Address</span>
              <span className="text-[9px]">Shipper&apos;s Account Number</span>
            </div>
            <div className="flex-1 flex mt-1">
              <textarea 
                name="shipperName" 
                value={formData.shipperName} 
                onChange={handleChange} 
                className="flex-1 resize-none focus:outline-none focus:bg-blue-50 bg-transparent"
              />
              <input 
                type="text" 
                name="shipperAccount" 
                value={formData.shipperAccount} 
                onChange={handleChange} 
                className="w-24 border-l border-slate-200 pl-1 focus:outline-none focus:bg-blue-50 bg-transparent"
              />
            </div>
          </div>
          <div className="col-span-6 border-b border-black p-1 text-[9px]">
            <p>Not negotiable</p>
            <h3 className="font-bold text-sm my-1 uppercase">Air Waybill</h3>
            <p className="text-[8px] leading-tight text-slate-600">
              Issued by AeroNexus. Copies 1, 2 and 3 of this Air Waybill are originals and have the same validity.
              It is agreed that the goods described herein are accepted in apparent good order and condition (except as noted) for carriage SUBJECT TO THE CONDITIONS OF CONTRACT ON THE REVERSE HEREOF.
            </p>
          </div>

        {/* Row 2: Consignee */}
        <div className="col-span-6 border-r border-b border-black p-1 flex flex-col h-24">
          <div className="flex justify-between">
            <span className="text-[9px] font-bold">Consignee&apos;s Name and Address</span>
            <span className="text-[9px]">Consignee&apos;s Account Number</span>
          </div>
          <div className="flex-1 flex mt-1">
            <textarea 
              name="consigneeName" 
              value={formData.consigneeName} 
              onChange={handleChange} 
              className="flex-1 resize-none focus:outline-none focus:bg-blue-50 bg-transparent"
            />
            <input 
              type="text" 
              name="consigneeAccount" 
              value={formData.consigneeAccount} 
              onChange={handleChange} 
              className="w-24 border-l border-slate-200 pl-1 focus:outline-none focus:bg-blue-50 bg-transparent"
            />
          </div>
        </div>
        <div className="col-span-6 border-b border-black p-1 flex flex-col">
          <span className="text-[9px] font-bold">Issuing Carrier&apos;s Agent Name and City</span>
          <textarea 
            name="issuingCarrierName" 
            value={formData.issuingCarrierName} 
            onChange={handleChange} 
            className="flex-1 resize-none mt-1 focus:outline-none focus:bg-blue-50 bg-transparent"
          />
        </div>

        {/* Row 3: Agent details */}
        <div className="col-span-6 border-r border-b border-black grid grid-cols-2">
          <div className="border-r border-black p-1 flex flex-col h-12">
            <span className="text-[9px] font-bold">Agent&apos;s IATA Code</span>
            <input 
              type="text" 
              name="agentIataCode" 
              value={formData.agentIataCode} 
              onChange={handleChange} 
              className="flex-1 mt-1 focus:outline-none focus:bg-blue-50 bg-transparent"
            />
          </div>
          <div className="p-1 flex flex-col h-12">
            <span className="text-[9px] font-bold">Account No.</span>
            <input 
              type="text" 
              name="agentAccount" 
              value={formData.agentAccount} 
              onChange={handleChange} 
              className="flex-1 mt-1 focus:outline-none focus:bg-blue-50 bg-transparent"
            />
          </div>
        </div>
        <div className="col-span-6 border-b border-black p-1 flex flex-col h-12">
          <span className="text-[9px] font-bold">Accounting Information</span>
          <textarea className="flex-1 resize-none mt-1 focus:outline-none focus:bg-blue-50 bg-transparent" />
        </div>

        {/* Row 4: Routing */}
        <div className="col-span-6 border-r border-b border-black grid grid-cols-12">
          <div className="col-span-4 border-r border-black p-1 flex flex-col h-12">
            <span className="text-[9px] font-bold">Airport of Departure</span>
            <input 
              type="text" 
              name="airportOfDeparture" 
              value={formData.airportOfDeparture} 
              onChange={handleChange} 
              className="flex-1 mt-1 focus:outline-none focus:bg-blue-50 bg-transparent"
            />
          </div>
          <div className="col-span-8 p-1 flex flex-col h-12">
            <span className="text-[9px] font-bold">Requested Routing</span>
            <input 
              type="text" 
              className="flex-1 mt-1 focus:outline-none focus:bg-blue-50 bg-transparent"
            />
          </div>
        </div>
        <div className="col-span-6 border-b border-black grid grid-cols-12">
          <div className="col-span-2 border-r border-black p-1 flex flex-col h-12">
            <span className="text-[9px] font-bold">To</span>
            <input 
              type="text" 
              name="routingAndDestination" 
              value={formData.routingAndDestination} 
              onChange={handleChange} 
              className="flex-1 mt-1 focus:outline-none focus:bg-blue-50 bg-transparent"
            />
          </div>
          <div className="col-span-2 border-r border-black p-1 flex flex-col h-12">
            <span className="text-[9px] font-bold">By First Carrier</span>
            <input 
              type="text" 
              name="firstCarrier" 
              value={formData.firstCarrier} 
              onChange={handleChange} 
              className="flex-1 mt-1 focus:outline-none focus:bg-blue-50 bg-transparent"
            />
          </div>
          <div className="col-span-2 border-r border-black p-1 flex flex-col h-12">
            <span className="text-[9px] font-bold">To</span>
            <input type="text" className="flex-1 mt-1 focus:outline-none focus:bg-blue-50 bg-transparent" />
          </div>
          <div className="col-span-2 border-r border-black p-1 flex flex-col h-12">
            <span className="text-[9px] font-bold">By</span>
            <input type="text" className="flex-1 mt-1 focus:outline-none focus:bg-blue-50 bg-transparent" />
          </div>
          <div className="col-span-2 border-r border-black p-1 flex flex-col h-12">
            <span className="text-[9px] font-bold">To</span>
            <input type="text" className="flex-1 mt-1 focus:outline-none focus:bg-blue-50 bg-transparent" />
          </div>
          <div className="col-span-2 p-1 flex flex-col h-12">
            <span className="text-[9px] font-bold">By</span>
            <input type="text" className="flex-1 mt-1 focus:outline-none focus:bg-blue-50 bg-transparent" />
          </div>
        </div>

        {/* Row 5: Currency & Values */}
        <div className="col-span-6 border-r border-b border-black grid grid-cols-12">
          <div className="col-span-2 border-r border-black p-1 flex flex-col h-12">
            <span className="text-[9px] font-bold">Currency</span>
            <input 
              type="text" 
              name="currency" 
              value={formData.currency} 
              onChange={handleChange} 
              className="flex-1 mt-1 focus:outline-none focus:bg-blue-50 bg-transparent text-center"
            />
          </div>
          <div className="col-span-2 border-r border-black p-1 flex flex-col h-12">
            <span className="text-[9px] font-bold">CHGS Code</span>
            <input 
              type="text" 
              name="chgsCode" 
              value={formData.chgsCode} 
              onChange={handleChange} 
              className="flex-1 mt-1 focus:outline-none focus:bg-blue-50 bg-transparent text-center"
            />
          </div>
          <div className="col-span-2 border-r border-black p-1 flex flex-col h-12 text-center">
            <span className="text-[9px] font-bold">WT/VAL</span>
            <div className="flex flex-1 mt-1">
              <div className="flex-1 border-r border-slate-300 flex items-center justify-center">
                <input type="text" name="wtVal" value={formData.wtVal === 'P' ? 'P' : ''} readOnly className="w-full text-center bg-transparent focus:outline-none" />
              </div>
              <div className="flex-1 flex items-center justify-center">
                <input type="text" name="wtVal" value={formData.wtVal === 'C' ? 'C' : ''} readOnly className="w-full text-center bg-transparent focus:outline-none" />
              </div>
            </div>
          </div>
          <div className="col-span-2 border-r border-black p-1 flex flex-col h-12 text-center">
            <span className="text-[9px] font-bold">Other</span>
            <div className="flex flex-1 mt-1">
              <div className="flex-1 border-r border-slate-300 flex items-center justify-center">
                <input type="text" name="other" value={formData.other === 'P' ? 'P' : ''} readOnly className="w-full text-center bg-transparent focus:outline-none" />
              </div>
              <div className="flex-1 flex items-center justify-center">
                <input type="text" name="other" value={formData.other === 'C' ? 'C' : ''} readOnly className="w-full text-center bg-transparent focus:outline-none" />
              </div>
            </div>
          </div>
          <div className="col-span-4 p-1 flex flex-col h-12">
            <span className="text-[9px] font-bold">Declared Value for Carriage</span>
            <input 
              type="text" 
              name="declaredValueCarriage" 
              value={formData.declaredValueCarriage} 
              onChange={handleChange} 
              className="flex-1 mt-1 focus:outline-none focus:bg-blue-50 bg-transparent"
            />
          </div>
        </div>
        <div className="col-span-6 border-b border-black grid grid-cols-12">
          <div className="col-span-4 border-r border-black p-1 flex flex-col h-12">
            <span className="text-[9px] font-bold">Declared Value for Customs</span>
            <input 
              type="text" 
              name="declaredValueCustoms" 
              value={formData.declaredValueCustoms} 
              onChange={handleChange} 
              className="flex-1 mt-1 focus:outline-none focus:bg-blue-50 bg-transparent"
            />
          </div>
          <div className="col-span-4 border-r border-black p-1 flex flex-col h-12">
            <span className="text-[9px] font-bold">Airport of Destination</span>
            <input 
              type="text" 
              name="airportOfDestination" 
              value={formData.airportOfDestination} 
              onChange={handleChange} 
              className="flex-1 mt-1 focus:outline-none focus:bg-blue-50 bg-transparent"
            />
          </div>
          <div className="col-span-4 p-1 flex flex-col h-12">
            <span className="text-[9px] font-bold">Flight/Date</span>
            <input type="text" className="flex-1 mt-1 focus:outline-none focus:bg-blue-50 bg-transparent" />
          </div>
        </div>

        {/* Row 6: Handling Info */}
        <div className="col-span-12 border-b border-black p-1 flex flex-col h-16">
          <span className="text-[9px] font-bold">Handling Information</span>
          <textarea 
            name="handlingInformation" 
            value={formData.handlingInformation} 
            onChange={handleChange} 
            className="flex-1 resize-none mt-1 focus:outline-none focus:bg-blue-50 bg-transparent font-mono"
          />
        </div>

        {/* Row 7: Cargo Details Header */}
        <div className="col-span-12 border-b-2 border-black grid grid-cols-12 text-center bg-slate-50">
          <div className="col-span-1 border-r border-black p-1"><span className="text-[9px] font-bold">No. of Pieces RCP</span></div>
          <div className="col-span-2 border-r border-black p-1"><span className="text-[9px] font-bold">Gross Weight</span></div>
          <div className="col-span-1 border-r border-black p-1"><span className="text-[9px] font-bold">kg lb</span></div>
          <div className="col-span-1 border-r border-black p-1">
            <span className="text-[9px] font-bold">Rate Class</span>
            <div className="border-t border-black mt-1 text-[8px]">Commodity Item No.</div>
          </div>
          <div className="col-span-2 border-r border-black p-1"><span className="text-[9px] font-bold">Chargeable Weight</span></div>
          <div className="col-span-2 border-r border-black p-1"><span className="text-[9px] font-bold">Rate / Charge</span></div>
          <div className="col-span-3 p-1"><span className="text-[9px] font-bold">Total / Nature and Quantity of Goods (incl. Dimensions or Volume)</span></div>
        </div>

        {/* Row 8: Cargo Details Body */}
        <div className="col-span-12 border-b-2 border-black grid grid-cols-12 h-48">
          <div className="col-span-1 border-r border-black p-1">
            <textarea name="pieces" value={formData.pieces} onChange={handleChange} className="w-full h-full resize-none text-center focus:outline-none focus:bg-blue-50 bg-transparent" />
          </div>
          <div className="col-span-2 border-r border-black p-1">
            <textarea name="grossWeight" value={formData.grossWeight} onChange={handleChange} className="w-full h-full resize-none text-right focus:outline-none focus:bg-blue-50 bg-transparent" />
          </div>
          <div className="col-span-1 border-r border-black p-1">
            <textarea name="kgLb" value={formData.kgLb} onChange={handleChange} className="w-full h-full resize-none text-center focus:outline-none focus:bg-blue-50 bg-transparent" />
          </div>
          <div className="col-span-1 border-r border-black p-1 flex flex-col">
            <input type="text" name="rateClass" value={formData.rateClass} onChange={handleChange} className="w-full text-center focus:outline-none focus:bg-blue-50 bg-transparent mb-1" />
            <textarea name="commodityItemNo" value={formData.commodityItemNo} onChange={handleChange} className="w-full flex-1 resize-none text-center focus:outline-none focus:bg-blue-50 bg-transparent" />
          </div>
          <div className="col-span-2 border-r border-black p-1">
            <textarea name="chargeableWeight" value={formData.chargeableWeight} onChange={handleChange} className="w-full h-full resize-none text-right focus:outline-none focus:bg-blue-50 bg-transparent" />
          </div>
          <div className="col-span-2 border-r border-black p-1">
            <textarea name="rateCharge" value={formData.rateCharge} onChange={handleChange} className="w-full h-full resize-none text-right focus:outline-none focus:bg-blue-50 bg-transparent" />
          </div>
          <div className="col-span-3 p-1 flex flex-col">
            <input type="text" name="total" value={formData.total} onChange={handleChange} className="w-full text-right font-bold focus:outline-none focus:bg-blue-50 bg-transparent mb-2" />
            <textarea name="natureOfGoods" value={formData.natureOfGoods} onChange={handleChange} className="w-full flex-1 resize-none focus:outline-none focus:bg-blue-50 bg-transparent font-mono" />
          </div>
        </div>

        {/* Row 8.5: Other Charges */}
        <div className="col-span-12 border-b-2 border-black grid grid-cols-12 h-16">
          <div className="col-span-6 border-r border-black p-1 flex flex-col">
            <span className="text-[9px] font-bold">Other Charges</span>
            <textarea 
              name="otherCharges" 
              value={[
                data?.fuelSurcharge ? `MYC ${data.fuelSurcharge}` : '',
                data?.securitySurcharge ? `XBC ${data.securitySurcharge}` : '',
                data?.otherCharges || ''
              ].filter(Boolean).join(' ')} 
              readOnly
              className="w-full flex-1 resize-none focus:outline-none focus:bg-blue-50 bg-transparent font-mono" 
            />
          </div>
          <div className="col-span-6 p-1 flex flex-col">
            <span className="text-[9px] font-bold">Total Other Charges Due Agent / Carrier</span>
            <div className="flex-1 flex items-end justify-between">
              <span className="text-[9px]">Total Prepaid: <span className="font-bold">{formData.total}</span></span>
              <span className="text-[9px]">Total Collect: <span className="font-bold">0.00</span></span>
            </div>
          </div>
        </div>

        {/* Row 9: Footer Signatures */}
        <div className="col-span-12 grid grid-cols-12">
          <div className="col-span-6 border-r border-black p-2 flex flex-col justify-end h-24">
            <p className="text-[8px] text-slate-600 mb-4">
              Shipper certifies that the particulars on the face hereof are correct and that insofar as any part of the consignment contains dangerous goods, such part is properly described by name and is in proper condition for carriage by air according to the applicable Dangerous Goods Regulations.
            </p>
            <div className="border-b border-black border-dashed w-full mb-1">
              <input type="text" name="signatureShipper" value={formData.signatureShipper} onChange={handleChange} className="w-full text-center font-cursive text-sm focus:outline-none focus:bg-blue-50 bg-transparent" />
            </div>
            <span className="text-[9px] font-bold text-center">Signature of Shipper or his Agent</span>
          </div>
          <div className="col-span-6 p-2 flex flex-col justify-end h-24">
            <div className="flex space-x-2 mb-1">
              <div className="flex-1 border-b border-black border-dashed">
                <input type="text" name="dateExecuted" value={formData.dateExecuted} onChange={handleChange} className="w-full text-center focus:outline-none focus:bg-blue-50 bg-transparent" />
              </div>
              <div className="flex-1 border-b border-black border-dashed">
                <input type="text" name="placeExecuted" value={formData.placeExecuted} onChange={handleChange} className="w-full text-center focus:outline-none focus:bg-blue-50 bg-transparent" />
              </div>
              <div className="flex-1 border-b border-black border-dashed">
                <input type="text" name="signatureCarrier" value={formData.signatureCarrier} onChange={handleChange} className="w-full text-center font-cursive text-sm focus:outline-none focus:bg-blue-50 bg-transparent" />
              </div>
            </div>
            <div className="flex space-x-2">
              <span className="flex-1 text-[9px] font-bold text-center">Executed on (date)</span>
              <span className="flex-1 text-[9px] font-bold text-center">at (place)</span>
              <span className="flex-1 text-[9px] font-bold text-center">Signature of Issuing Carrier or its Agent</span>
            </div>
          </div>
        </div>

      </div>
    </div>
    </div>
  );
}
