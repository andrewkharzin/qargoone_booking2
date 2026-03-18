import React from 'react';

interface DGDFormProps {
  data: any;
}

export function DGDForm({ data }: DGDFormProps) {
  return (
    <div className="bg-white text-black p-6 w-full max-w-5xl mx-auto font-sans text-xs dgd-border print:shadow-none print:p-4">
      <div className="text-center mb-2">
        <h1 className="text-xl font-bold tracking-wide uppercase">Shipper&apos;s Declaration for Dangerous Goods</h1>
      </div>

      <div className="grid grid-cols-12 border-2 border-black">
        {/* Left Column */}
        <div className="col-span-6 border-r-2 border-black flex flex-col">
          <div className="border-b-2 border-black p-2 h-24">
            <span className="font-bold block mb-1">Shipper</span>
            <div className="whitespace-pre-wrap">{data.shipperName || 'Global Logistics Ltd\n123 Cargo Way\nLondon, UK'}</div>
          </div>
          <div className="border-b-2 border-black p-2 h-24">
            <span className="font-bold block mb-1">Consignee</span>
            <div className="whitespace-pre-wrap">{data.consigneeName || 'Tech Imports Inc\n456 Receiver Blvd\nNew York, NY, USA'}</div>
          </div>
          <div className="p-2 flex-1">
            <p className="font-bold mb-1">Two completed and signed copies of this Declaration must be handed to the operator.</p>
            <p className="text-[10px] uppercase mt-4">
              Transport Details<br/>
              This shipment is within the limitations prescribed for:<br/>
              (delete non-applicable)
            </p>
            <div className="flex space-x-4 mt-2 font-bold">
              <div className="border border-black px-2 py-1 line-through text-slate-400">PASSENGER AND CARGO AIRCRAFT</div>
              <div className="border border-black px-2 py-1">CARGO AIRCRAFT ONLY</div>
            </div>
          </div>
        </div>

        {/* Right Column */}
        <div className="col-span-6 flex flex-col">
          <div className="border-b-2 border-black p-2 h-12 flex justify-between">
            <div>
              <span className="font-bold block">Air Waybill No.</span>
              <span>{data.awbNumber || '125-12345675'}</span>
            </div>
            <div className="text-right">
              <span className="font-bold block">Page 1 of 1 Pages</span>
            </div>
          </div>
          <div className="border-b-2 border-black p-2 h-12">
            <span className="font-bold block">Shipper&apos;s Reference Number</span>
            <span>{data.reference || 'REF-998877'}</span>
          </div>
          <div className="border-b-2 border-black p-2 flex-1 text-rose-700 font-bold text-[10px] leading-tight">
            WARNING<br/>
            Failure to comply in all respects with the applicable Dangerous Goods Regulations may be in breach of the applicable law, subject to legal penalties.
          </div>
          <div className="border-b-2 border-black p-2 h-16 grid grid-cols-2">
            <div className="border-r border-black pr-2">
              <span className="font-bold block">Airport of Departure:</span>
              <span>{data.origin || 'LHR'}</span>
            </div>
            <div className="pl-2">
              <span className="font-bold block">Airport of Destination:</span>
              <span>{data.dest || 'JFK'}</span>
            </div>
          </div>
        </div>

        {/* Nature and Quantity of Dangerous Goods */}
        <div className="col-span-12 border-t-2 border-black">
          <div className="text-center font-bold p-1 border-b-2 border-black bg-slate-50 uppercase tracking-widest">
            Nature and Quantity of Dangerous Goods
          </div>
          <div className="grid grid-cols-12 border-b-2 border-black text-center font-bold text-[10px]">
            <div className="col-span-1 border-r border-black p-1">UN or ID No.</div>
            <div className="col-span-4 border-r border-black p-1">Proper Shipping Name</div>
            <div className="col-span-1 border-r border-black p-1">Class or Div.</div>
            <div className="col-span-1 border-r border-black p-1">Packing Group</div>
            <div className="col-span-3 border-r border-black p-1">Quantity and Type of Packing</div>
            <div className="col-span-1 border-r border-black p-1">Packing Inst.</div>
            <div className="col-span-1 p-1">Authorization</div>
          </div>
          
          {/* DGR Item Row */}
          <div className="grid grid-cols-12 h-32 text-center">
            <div className="col-span-1 border-r border-black p-2 font-mono">{data.unNumber || 'UN3480'}</div>
            <div className="col-span-4 border-r border-black p-2 text-left font-bold">{data.properShippingName || 'Lithium ion batteries'}</div>
            <div className="col-span-1 border-r border-black p-2">{data.dgrClass || '9'}</div>
            <div className="col-span-1 border-r border-black p-2">{data.packingGroup || 'II'}</div>
            <div className="col-span-3 border-r border-black p-2 text-left">
              {data.pieces || '1'} Fibreboard Box<br/>
              x {data.weight || '15'} kg
            </div>
            <div className="col-span-1 border-r border-black p-2">{data.packingInst || '965'}</div>
            <div className="col-span-1 p-2"></div>
          </div>
        </div>

        {/* Additional Handling Info */}
        <div className="col-span-12 border-t-2 border-black p-2 h-24">
          <span className="font-bold block mb-1">Additional Handling Information</span>
          <div className="font-mono">{data.handlingInfo || 'Emergency Contact: +1-800-555-0199\nCargo Aircraft Only.'}</div>
        </div>

        {/* Signatures */}
        <div className="col-span-12 border-t-2 border-black grid grid-cols-12">
          <div className="col-span-6 border-r-2 border-black p-2">
            <p className="text-[10px] font-bold mb-2">
              I hereby declare that the contents of this consignment are fully and accurately described above by the proper shipping name, and are classified, packaged, marked and labelled/placarded, and are in all respects in proper condition for transport according to applicable international and national governmental regulations.
            </p>
            <p className="text-[10px] font-bold">I declare that all of the applicable air transport requirements have been met.</p>
          </div>
          <div className="col-span-6 p-2 grid grid-cols-2 gap-2">
            <div>
              <span className="font-bold block text-[9px]">Name/Title of Signatory</span>
              <div className="border-b border-black mt-4">{data.signatoryName || 'John Doe, Logistics Manager'}</div>
            </div>
            <div>
              <span className="font-bold block text-[9px]">Date</span>
              <div className="border-b border-black mt-4">{data.date || '15-Mar-2026'}</div>
            </div>
            <div className="col-span-2 mt-2">
              <span className="font-bold block text-[9px]">Signature (see warning above)</span>
              <div className="border-b border-black mt-6 font-cursive text-lg">{data.signatoryName || 'John Doe'}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
