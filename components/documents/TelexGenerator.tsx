import React, { useState } from 'react';
import { Booking } from '@/components/context/BookingContext';
import { FileText, Copy, CheckCircle2 } from 'lucide-react';

interface TelexGeneratorProps {
  booking: Booking;
}

export function TelexGenerator({ booking }: TelexGeneratorProps) {
  const [copied, setCopied] = useState<string | null>(null);
  const [activeMessage, setActiveMessage] = useState<'FWB' | 'FHL' | 'FFA'>('FWB');

  const generateFWB = () => {
    const { data, awb } = booking;
    const awbParts = awb.split('-');
    const prefix = awbParts[0] || '125';
    const serial = awbParts[1] || '12345675';
    const dest = data.dest || 'XXX';
    const origin = data.origin || 'XXX';
    const pcs = data.pieces || 0;
    const wt = data.weight || 0;
    const vol = data.volume || 0;
    const flt = data.flight || 'XX000';
    const date = data.date ? data.date.split('-').slice(1).join('') : '0101'; // MMdd
    const nature = data.natureOfGoods || 'CONSOL';

    return `FWB/17
${prefix}-${serial}${origin}${dest}/T${pcs}K${wt}MC${vol}
FLT/${flt}/${date.substring(0, 2)}
RTG/${dest}${data.firstCarrier || 'XX'}
SHP
/${data.shipperName?.substring(0, 35).toUpperCase() || 'UNKNOWN'}
/${data.shipperAddress?.substring(0, 35).toUpperCase() || 'UNKNOWN'}
/UNKNOWN
/XX
CNE
/${data.consigneeName?.substring(0, 35).toUpperCase() || 'UNKNOWN'}
/${data.consigneeAddress?.substring(0, 35).toUpperCase() || 'UNKNOWN'}
/UNKNOWN
/XX
CVD/${data.currency || 'USD'}/PP/NVD/NCV/XXX
RTD/1/P${pcs}/K${wt}/CQ/W${wt}/R${data.rateCharge || 0}/T${(wt * (data.rateCharge || 0)).toFixed(2)}
/NG/${nature.toUpperCase()}
OTH/P/W/C
/T/${(wt * (data.rateCharge || 0)).toFixed(2)}
CER
/CONTACT CARRIER`;
  };

  const generateFHL = () => {
    if (!booking.hawbs || booking.hawbs.length === 0) {
      return 'NO HOUSE WAYBILLS FOUND FOR THIS CONSOLIDATION.';
    }

    const { data, awb } = booking;
    const awbParts = awb.split('-');
    const prefix = awbParts[0] || '125';
    const serial = awbParts[1] || '12345675';
    const dest = data.dest || 'XXX';
    const origin = data.origin || 'XXX';

    let fhl = `FHL/4
MBI/${prefix}-${serial}${origin}${dest}/T${data.pieces}K${data.weight}
`;

    booking.hawbs.forEach((hawb) => {
      fhl += `HBS/${hawb.hawbNumber}/${origin}${dest}/${hawb.pieces}/K${hawb.weight}/${hawb.natureOfGoods.toUpperCase()}
TXT/SHP
/${hawb.shipperName.substring(0, 35).toUpperCase()}
TXT/CNE
/${hawb.consigneeName.substring(0, 35).toUpperCase()}
`;
    });

    return fhl.trim();
  };

  const generateFFA = () => {
    const { data, awb } = booking;
    const awbParts = awb.split('-');
    const prefix = awbParts[0] || '125';
    const serial = awbParts[1] || '12345675';
    const dest = data.dest || 'XXX';
    const origin = data.origin || 'XXX';
    const pcs = data.pieces || 0;
    const wt = data.weight || 0;
    const vol = data.volume || 0;
    const flt = data.flight || 'XX000';
    const date = data.date ? new Date(data.date).getDate().toString().padStart(2, '0') + new Date(data.date).toLocaleString('en-US', { month: 'short' }).toUpperCase() : '01JAN';
    const nature = data.natureOfGoods || 'CONSOL';

    return `FFA/3
${prefix}-${serial}${origin}${dest}/T${pcs}K${wt}MC${vol}
${flt}/${date}/${origin}${dest}/NN
/${nature.toUpperCase()}`;
  };

  const getMessageContent = () => {
    switch (activeMessage) {
      case 'FWB': return generateFWB();
      case 'FHL': return generateFHL();
      case 'FFA': return generateFFA();
      default: return '';
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(getMessageContent());
    setCopied(activeMessage);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="bg-slate-900 rounded-xl border border-slate-800 overflow-hidden shadow-xl">
      <div className="bg-slate-800 px-4 py-3 border-b border-slate-700 flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <FileText className="w-4 h-4 text-slate-400" />
          <h3 className="text-sm font-medium text-slate-200">Telex Generator</h3>
        </div>
        <div className="flex space-x-1">
          <button
            onClick={() => setActiveMessage('FWB')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
              activeMessage === 'FWB' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700'
            }`}
          >
            FWB
          </button>
          {booking.data.consolidation && (
            <button
              onClick={() => setActiveMessage('FHL')}
              className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
                activeMessage === 'FHL' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700'
              }`}
            >
              FHL
            </button>
          )}
          <button
            onClick={() => setActiveMessage('FFA')}
            className={`px-3 py-1 text-xs font-medium rounded-md transition-colors ${
              activeMessage === 'FFA' ? 'bg-blue-600 text-white' : 'text-slate-400 hover:text-slate-200 hover:bg-slate-700'
            }`}
          >
            FFA
          </button>
        </div>
      </div>
      
      <div className="relative">
        <pre className="p-4 text-xs font-mono text-emerald-400 bg-slate-900 overflow-x-auto whitespace-pre-wrap min-h-[200px]">
          {getMessageContent()}
        </pre>
        
        <button
          onClick={handleCopy}
          className="absolute top-2 right-2 p-2 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg transition-colors border border-slate-700"
          title="Copy to clipboard"
        >
          {copied === activeMessage ? <CheckCircle2 className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}
