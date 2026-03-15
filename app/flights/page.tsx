'use client';

import React from 'react';
import { Plane, Map, Calendar, Clock, ArrowRight, Activity } from 'lucide-react';

const flights = [
  { id: '1', flightNo: 'AC701', origin: 'FRA', dest: 'JFK', etd: '14:30', eta: '17:45', status: 'On Time', load: 85, acType: 'B777F', route: ['FRA', 'JFK'] },
  { id: '2', flightNo: 'AC702', origin: 'LHR', dest: 'DXB', etd: '16:00', eta: '02:15', status: 'Delayed', load: 92, acType: 'B747-8F', route: ['LHR', 'DXB'] },
  { id: '3', flightNo: 'AC703', origin: 'HKG', dest: 'LAX', etd: '22:15', eta: '20:30', status: 'Scheduled', load: 78, acType: 'A330-200F', route: ['HKG', 'ANC', 'LAX'] },
  { id: '4', flightNo: 'AC704', origin: 'AMS', dest: 'ORD', etd: '09:45', eta: '12:10', status: 'Departed', load: 98, acType: 'B777F', route: ['AMS', 'ORD'] },
];

export default function FlightsPage() {
  return (
    <>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Flight Routing & Schedule</h1>
          <p className="text-slate-500 text-sm mt-1">Monitor active freighter flights and segment routing.</p>
        </div>
        
        <div className="flex space-x-3">
          <button className="flex items-center px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors">
            <Calendar className="w-4 h-4 mr-2 text-slate-500" />
            View Calendar
          </button>
          <button className="flex items-center px-4 py-2 bg-blue-600 border border-transparent rounded-lg text-sm font-medium text-white hover:bg-blue-700 shadow-sm transition-colors">
            <Map className="w-4 h-4 mr-2" />
            Network Map
          </button>
        </div>
      </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Flight List */}
            <div className="lg:col-span-2 space-y-4">
              {flights.map(flight => (
                <div key={flight.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 hover:border-blue-300 transition-colors">
                  <div className="flex justify-between items-start mb-6">
                    <div className="flex items-center space-x-4">
                      <div className="p-3 bg-blue-50 rounded-xl text-blue-600">
                        <Plane className="w-6 h-6" />
                      </div>
                      <div>
                        <h3 className="text-xl font-mono font-bold text-slate-900">{flight.flightNo}</h3>
                        <p className="text-sm text-slate-500 font-medium">Aircraft: {flight.acType}</p>
                      </div>
                    </div>
                    <div className="flex flex-col items-end">
                      <span className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${
                        flight.status === 'On Time' ? 'bg-emerald-100 text-emerald-800' :
                        flight.status === 'Delayed' ? 'bg-rose-100 text-rose-800' :
                        flight.status === 'Departed' ? 'bg-blue-100 text-blue-800' :
                        'bg-slate-100 text-slate-700'
                      }`}>
                        {flight.status}
                      </span>
                      <div className="mt-2 flex items-center text-sm text-slate-500">
                        <Activity className="w-4 h-4 mr-1 text-slate-400" />
                        Load: <span className="font-mono font-bold text-slate-700 ml-1">{flight.load}%</span>
                      </div>
                    </div>
                  </div>

                  {/* Routing Visualization */}
                  <div className="relative pt-8 pb-4">
                    <div className="absolute top-10 left-8 right-8 h-1 bg-slate-200 rounded-full"></div>
                    <div className="flex justify-between relative z-10">
                      {flight.route.map((stop, index) => (
                        <div key={index} className="flex flex-col items-center">
                          <div className={`w-5 h-5 rounded-full border-4 border-white shadow-sm flex items-center justify-center ${
                            index === 0 ? 'bg-blue-500' : 
                            index === flight.route.length - 1 ? 'bg-emerald-500' : 'bg-amber-500'
                          }`}></div>
                          <span className="mt-2 font-bold text-slate-800">{stop}</span>
                          {index === 0 && <span className="text-xs font-mono text-slate-500">{flight.etd}</span>}
                          {index === flight.route.length - 1 && <span className="text-xs font-mono text-slate-500">{flight.eta}</span>}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Sidebar Stats */}
            <div className="space-y-6">
              <div className="bg-slate-900 rounded-xl border border-slate-800 p-6 text-white shadow-lg">
                <h3 className="text-lg font-semibold mb-4 flex items-center">
                  <Activity className="w-5 h-5 mr-2 text-blue-400" />
                  Network Status
                </h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-400">On-Time Performance</span>
                      <span className="font-bold text-emerald-400">94.2%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-emerald-500 w-[94.2%]"></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-slate-400">Fleet Utilization</span>
                      <span className="font-bold text-blue-400">88.5%</span>
                    </div>
                    <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full bg-blue-500 w-[88.5%]"></div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wider mb-4">Upcoming Departures</h3>
                <div className="space-y-4">
                  {[1, 2, 3].map((i) => (
                    <div key={i} className="flex items-center justify-between border-b border-slate-100 pb-3 last:border-0 last:pb-0">
                      <div className="flex items-center">
                        <Clock className="w-4 h-4 text-slate-400 mr-3" />
                        <div>
                          <p className="font-mono font-bold text-slate-900">AC80{i}</p>
                          <p className="text-xs text-slate-500">FRA → SIN</p>
                        </div>
                      </div>
                      <span className="font-mono text-sm font-medium text-slate-700">In {i * 45}m</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
    </>
  );
}
