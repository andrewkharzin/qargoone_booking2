import React from 'react';
import { Plane, ArrowRight, Clock, AlertCircle } from 'lucide-react';

const flights = [
  { id: '1', flightNo: 'AC701', origin: 'FRA', dest: 'JFK', etd: '14:30', eta: '17:45', status: 'On Time', load: 85, acType: 'B777F' },
  { id: '2', flightNo: 'AC702', origin: 'LHR', dest: 'DXB', etd: '16:00', eta: '02:15', status: 'Delayed', load: 92, acType: 'B747-8F' },
  { id: '3', flightNo: 'AC703', origin: 'HKG', dest: 'LAX', etd: '22:15', eta: '20:30', status: 'Scheduled', load: 78, acType: 'A330-200F' },
  { id: '4', flightNo: 'AC704', origin: 'AMS', dest: 'ORD', etd: '09:45', eta: '12:10', status: 'Departed', load: 98, acType: 'B777F' },
];

export function ActiveFlights() {
  return (
    <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col h-full">
      <div className="px-6 py-5 border-b border-slate-200 flex justify-between items-center">
        <h2 className="text-lg font-semibold text-slate-900">Active Freighter Flights</h2>
        <button className="text-sm font-medium text-blue-600 hover:text-blue-700">Full Schedule</button>
      </div>
      
      <div className="divide-y divide-slate-100 flex-1 overflow-y-auto">
        {flights.map((flight) => (
          <div key={flight.id} className="p-5 hover:bg-slate-50 transition-colors">
            <div className="flex justify-between items-center mb-3">
              <div className="flex items-center space-x-3">
                <div className="p-2 bg-blue-50 rounded-lg text-blue-600">
                  <Plane className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-mono font-bold text-slate-900 text-lg">{flight.flightNo}</h3>
                  <p className="text-xs text-slate-500 font-medium">{flight.acType}</p>
                </div>
              </div>
              <FlightStatusBadge status={flight.status} />
            </div>
            
            <div className="flex items-center justify-between px-2 py-3 bg-slate-50 rounded-lg border border-slate-100">
              <div className="text-center">
                <p className="text-2xl font-bold text-slate-800">{flight.origin}</p>
                <p className="text-xs font-mono text-slate-500 mt-1">{flight.etd}</p>
              </div>
              
              <div className="flex-1 px-4 flex flex-col items-center">
                <div className="w-full h-px bg-slate-300 relative flex items-center justify-center">
                  <ArrowRight className="w-4 h-4 text-slate-400 absolute bg-slate-50 px-1" />
                </div>
                <p className="text-[10px] uppercase tracking-widest text-slate-400 mt-2 font-semibold">Direct</p>
              </div>
              
              <div className="text-center">
                <p className="text-2xl font-bold text-slate-800">{flight.dest}</p>
                <p className="text-xs font-mono text-slate-500 mt-1">{flight.eta}</p>
              </div>
            </div>
            
            <div className="mt-4 flex items-center justify-between">
              <div className="flex items-center text-sm text-slate-500">
                <span className="font-medium mr-2">Load Factor:</span>
                <div className="w-24 h-2 bg-slate-200 rounded-full overflow-hidden">
                  <div 
                    className={`h-full rounded-full ${flight.load > 90 ? 'bg-amber-500' : 'bg-emerald-500'}`} 
                    style={{ width: `${flight.load}%` }}
                  />
                </div>
                <span className="ml-2 font-mono font-medium text-slate-700">{flight.load}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FlightStatusBadge({ status }: { status: string }) {
  let color = 'bg-slate-100 text-slate-800';
  let icon = null;

  switch (status) {
    case 'On Time':
      color = 'bg-emerald-100 text-emerald-800';
      icon = <Clock className="w-3 h-3 mr-1" />;
      break;
    case 'Delayed':
      color = 'bg-rose-100 text-rose-800';
      icon = <AlertCircle className="w-3 h-3 mr-1" />;
      break;
    case 'Departed':
      color = 'bg-blue-100 text-blue-800';
      icon = <Plane className="w-3 h-3 mr-1" />;
      break;
    case 'Scheduled':
      color = 'bg-slate-100 text-slate-700';
      icon = <Clock className="w-3 h-3 mr-1" />;
      break;
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-1 rounded-full text-xs font-semibold ${color}`}>
      {icon}
      {status}
    </span>
  );
}
