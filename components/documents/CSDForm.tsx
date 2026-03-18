'use client';

import React from 'react';
import { BookingData } from '@/components/context/BookingContext';

interface CSDFormProps {
  data: BookingData;
  awbNumber: string;
}

export function CSDForm({ data, awbNumber }: CSDFormProps) {
  return (
    <div className="bg-white border border-slate-200 shadow-sm max-w-4xl mx-auto text-[11px] font-sans text-black print:shadow-none print:border-none">
      {/* Header */}
      <div className="flex flex-col items-center justify-center p-4 border-b border-black">
        <div className="font-bold text-2xl tracking-widest mb-1">IATA</div>
        <div className="font-bold text-lg">Consignment Security Declaration</div>
      </div>

      {/* Row 1 */}
      <div className="flex border-b border-black min-h-[60px]">
        <div className="w-1/2 border-r border-black p-2">
          <div className="font-semibold mb-1">Regulated Entity Category (RA, KC or AO) and Identifier</div>
          <div className="text-xs text-slate-600 mb-2">(of the regulated party issuing the security status)</div>
          <div className="font-mono">{data.agentIataCode ? `RA-${data.agentIataCode}` : 'RA-UNKNOWN'}</div>
        </div>
        <div className="w-1/2 p-2">
          <div className="font-semibold mb-1">Unique Consignment Identifier</div>
          <div className="text-xs text-slate-600 mb-2">(if AWB format is nnn-nnnnnnnn)</div>
          <div className="font-mono text-sm font-bold">{awbNumber}</div>
        </div>
      </div>

      {/* Row 2 */}
      <div className="border-b border-black p-2 min-h-[60px]">
        <div className="font-semibold mb-2">Contents of Consignment</div>
        <div className="flex items-center mb-2">
          <div className={`w-3 h-3 border border-black mr-2 flex items-center justify-center ${data.consolidation ? 'bg-black text-white' : ''}`}>
            {data.consolidation && '✓'}
          </div>
          <span>Consolidation</span>
        </div>
        <div className="font-mono">{data.natureOfGoods}</div>
      </div>

      {/* Row 3 */}
      <div className="flex border-b border-black min-h-[60px]">
        <div className="w-1/3 border-r border-black p-2">
          <div className="font-semibold mb-1">Origin</div>
          <div className="font-mono text-lg">{data.origin}</div>
        </div>
        <div className="w-1/3 border-r border-black p-2">
          <div className="font-semibold mb-1">Destination</div>
          <div className="font-mono text-lg">{data.dest}</div>
        </div>
        <div className="w-1/3 p-2">
          <div className="font-semibold mb-1">Transfer/Transit points (if known)</div>
          <div className="font-mono">N/A</div>
        </div>
      </div>

      {/* Row 4 */}
      <div className="flex border-b border-black min-h-[120px]">
        <div className="w-1/4 border-r border-black p-2">
          <div className="font-semibold mb-1">Security Status</div>
          <div className="font-mono text-lg font-bold mt-4 text-center">SPX</div>
        </div>
        <div className="w-3/4 flex flex-col">
          <div className="border-b border-black p-1 bg-slate-100 font-semibold text-center">
            Reasons for issuing the Security Status
          </div>
          <div className="flex flex-1">
            <div className="w-1/3 border-r border-black p-2">
              <div className="font-semibold mb-1">Received from</div>
              <div className="text-xs text-slate-600 mb-2">(codes)</div>
              <div className="font-mono">RC</div>
            </div>
            <div className="w-1/3 border-r border-black p-2">
              <div className="font-semibold mb-1">Screening Method</div>
              <div className="text-xs text-slate-600 mb-2">(codes)</div>
              <div className="font-mono">XRY</div>
            </div>
            <div className="w-1/3 p-2">
              <div className="font-semibold mb-1">Grounds for Exemption</div>
              <div className="text-xs text-slate-600 mb-2">(codes)</div>
              <div className="font-mono"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Row 5 */}
      <div className="border-b border-black p-2 min-h-[60px]">
        <div className="font-semibold mb-1">Other Screening Method(s)</div>
        <div className="text-xs text-slate-600 mb-2">(if applicable)</div>
        <div className="font-mono">EDD</div>
      </div>

      {/* Row 6 */}
      <div className="flex border-b border-black min-h-[80px]">
        <div className="w-1/2 border-r border-black p-2 flex flex-col justify-between">
          <div className="font-semibold mb-1">Security Status Issued by</div>
          <div className="flex items-end mt-4">
            <span className="mr-2">Name of Person or Employee ID</span>
            <span className="flex-1 border-b border-dotted border-black font-mono">{data.agentName || 'SYSTEM_AUTO'}</span>
          </div>
        </div>
        <div className="w-1/2 p-2 flex flex-col justify-between">
          <div className="font-semibold mb-1">Security Status Issued on</div>
          <div className="flex items-end mt-4 space-x-4">
            <div className="flex-1 flex items-end">
              <span className="mr-2">Date (ddmmmyy)</span>
              <span className="flex-1 border-b border-dotted border-black font-mono">
                {new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: '2-digit' }).replace(/ /g, '').toUpperCase()}
              </span>
            </div>
            <div className="flex-1 flex items-end">
              <span className="mr-2">Time (tttt)</span>
              <span className="flex-1 border-b border-dotted border-black font-mono">
                {new Date().toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' }).replace(':', '')}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Row 7 */}
      <div className="border-b border-black p-2 min-h-[60px]">
        <div className="font-semibold mb-1">Regulated Entity Category (RA, KC or AO) and Identifier</div>
        <div className="text-xs text-slate-600 mb-2">(of any regulated party who has accepted the security status given to a consignment by another regulated party)</div>
        <div className="font-mono">AO-{data.firstCarrier}</div>
      </div>

      {/* Row 8 */}
      <div className="p-2 min-h-[150px]">
        <div className="font-semibold mb-1">Additional Security Information</div>
        <div className="font-mono mt-2 whitespace-pre-wrap">
          {data.secureCargo ? 'Cargo is secure for passenger and all-cargo aircraft.' : 'Cargo is NOT secure.'}
          {'\n'}
          {data.handlingInfo}
        </div>
      </div>
    </div>
  );
}
