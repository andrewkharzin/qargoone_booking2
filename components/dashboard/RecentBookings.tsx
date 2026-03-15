import React from 'react';
import { MoreHorizontal, FileText, CheckCircle2, Clock, AlertTriangle } from 'lucide-react';

const bookings = [
  { id: '1', awb: '020-12345675', origin: 'FRA', dest: 'JFK', shipper: 'Global Logistics GmbH', pieces: 12, weight: '450.5', status: 'CONFIRMED', date: '2026-03-15' },
  { id: '2', awb: '020-98765432', origin: 'LHR', dest: 'DXB', shipper: 'FastFreight UK', pieces: 5, weight: '120.0', status: 'DRAFT', date: '2026-03-16' },
  { id: '3', awb: '020-55554444', origin: 'HKG', dest: 'LAX', shipper: 'Asia Pacific Cargo', pieces: 45, weight: '2100.0', status: 'AWB_ASSIGNED', date: '2026-03-15' },
  { id: '4', awb: '020-11112222', origin: 'AMS', dest: 'ORD', shipper: 'EuroShip BV', pieces: 8, weight: '340.2', status: 'FAILED', date: '2026-03-14' },
  { id: '5', awb: '020-99998888', origin: 'SIN', dest: 'SYD', shipper: 'Lion City Express', pieces: 20, weight: '890.0', status: 'CONFIRMED', date: '2026-03-17' },
];

export function RecentBookings() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-slate-900">Recent Bookings</h2>
        <button className="text-sm font-medium text-blue-600 hover:text-blue-700">View All</button>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200">
              <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">AWB Number</th>
              <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Route</th>
              <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Shipper</th>
              <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Pcs / Wt (kg)</th>
              <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-xs font-semibold text-slate-500 uppercase tracking-wider text-right">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {bookings.map((booking) => (
              <tr key={booking.id} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center">
                    <FileText className="w-4 h-4 text-slate-400 mr-2" />
                    <span className="font-mono text-sm font-medium text-slate-900">{booking.awb}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="flex items-center text-sm">
                    <span className="font-semibold text-slate-700">{booking.origin}</span>
                    <span className="mx-2 text-slate-400">→</span>
                    <span className="font-semibold text-slate-700">{booking.dest}</span>
                  </div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-600 truncate max-w-[150px]">
                  {booking.shipper}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-right font-mono text-slate-700">
                  {booking.pieces} <span className="text-slate-400 mx-1">/</span> {booking.weight}
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <StatusBadge status={booking.status} />
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                  <button className="text-slate-400 hover:text-slate-600">
                    <MoreHorizontal className="w-5 h-5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  let color = 'bg-slate-100 text-slate-800';
  let icon = null;

  switch (status) {
    case 'CONFIRMED':
      color = 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-600/20';
      icon = <CheckCircle2 className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'DRAFT':
      color = 'bg-slate-100 text-slate-700 ring-1 ring-slate-500/20';
      icon = <Clock className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'AWB_ASSIGNED':
      color = 'bg-blue-50 text-blue-700 ring-1 ring-blue-600/20';
      icon = <FileText className="w-3.5 h-3.5 mr-1" />;
      break;
    case 'FAILED':
      color = 'bg-rose-50 text-rose-700 ring-1 ring-rose-600/20';
      icon = <AlertTriangle className="w-3.5 h-3.5 mr-1" />;
      break;
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${color}`}>
      {icon}
      {status.replace('_', ' ')}
    </span>
  );
}
