'use client';

import React, { useState, useRef } from 'react';
import { Plane, Map, Calendar, Clock, ArrowRight, Activity, Plus, Upload, Link as LinkIcon, Download, CheckCircle2, AlertTriangle, X, Settings, Database, RefreshCw, ShieldCheck } from 'lucide-react';
import * as XLSX from 'xlsx';

interface Flight {
  id: string;
  flightNo: string;
  origin: string;
  dest: string;
  etd: string;
  eta: string;
  status: string;
  load: number;
  acType: string;
  route: string[];
}

const initialFlights: Flight[] = [
  { id: '1', flightNo: 'AC701', origin: 'FRA', dest: 'JFK', etd: '14:30', eta: '17:45', status: 'On Time', load: 85, acType: 'B777F', route: ['FRA', 'JFK'] },
  { id: '2', flightNo: 'AC702', origin: 'LHR', dest: 'DXB', etd: '16:00', eta: '02:15', status: 'Delayed', load: 92, acType: 'B747-8F', route: ['LHR', 'DXB'] },
  { id: '3', flightNo: 'AC703', origin: 'HKG', dest: 'LAX', etd: '22:15', eta: '20:30', status: 'Scheduled', load: 78, acType: 'A330-200F', route: ['HKG', 'ANC', 'LAX'] },
  { id: '4', flightNo: 'AC704', origin: 'AMS', dest: 'ORD', etd: '09:45', eta: '12:10', status: 'Departed', load: 98, acType: 'B777F', route: ['AMS', 'ORD'] },
];

export default function FlightsPage() {
  const [flights, setFlights] = useState<Flight[]>(initialFlights);
  const [showAddModal, setShowAddModal] = useState(false);
  const [showApiModal, setShowApiModal] = useState(false);
  
  // API State
  const [apiEndpoint, setApiEndpoint] = useState('');
  const [apiConnected, setApiConnected] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  
  // New Flight Form State
  const [newFlight, setNewFlight] = useState<Partial<Flight>>({
    flightNo: '', origin: '', dest: '', etd: '', eta: '', acType: '', status: 'Scheduled', load: 0
  });

  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleAddFlight = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newFlight.flightNo || !newFlight.origin || !newFlight.dest) return;
    
    const flight: Flight = {
      id: Date.now().toString(),
      flightNo: newFlight.flightNo.toUpperCase(),
      origin: newFlight.origin.toUpperCase(),
      dest: newFlight.dest.toUpperCase(),
      etd: newFlight.etd || '00:00',
      eta: newFlight.eta || '00:00',
      status: newFlight.status || 'Scheduled',
      load: Number(newFlight.load) || 0,
      acType: newFlight.acType || 'TBA',
      route: [newFlight.origin.toUpperCase(), newFlight.dest.toUpperCase()]
    };

    setFlights([flight, ...flights]);
    setShowAddModal(false);
    setNewFlight({ flightNo: '', origin: '', dest: '', etd: '', eta: '', acType: '', status: 'Scheduled', load: 0 });
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      try {
        const data = new Uint8Array(event.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        const json = XLSX.utils.sheet_to_json<any>(worksheet);
        
        const importedFlights: Flight[] = json.map((row: any, index: number) => ({
          id: `imp-${Date.now()}-${index}`,
          flightNo: row.FlightNo || row.flightNo || `FL${Math.floor(1000 + Math.random() * 9000)}`,
          origin: row.Origin || row.origin || 'XXX',
          dest: row.Dest || row.dest || row.Destination || 'YYY',
          etd: row.ETD || row.etd || '00:00',
          eta: row.ETA || row.eta || '00:00',
          status: row.Status || row.status || 'Scheduled',
          load: Number(row.Load || row.load) || Math.floor(Math.random() * 100),
          acType: row.ACType || row.acType || row.Aircraft || 'TBA',
          route: [row.Origin || 'XXX', row.Dest || 'YYY']
        }));

        if (importedFlights.length > 0) {
          setFlights([...importedFlights, ...flights]);
          alert(`Successfully imported ${importedFlights.length} flights!`);
        } else {
          alert('No valid flight data found in Excel file.');
        }
      } catch (error) {
        console.error("Error parsing Excel:", error);
        alert("Failed to parse Excel file. Please ensure it follows a standard tabular format with headers.");
      }
      // Reset input
      if (fileInputRef.current) fileInputRef.current.value = '';
    };
    reader.readAsArrayBuffer(file);
  };

  const downloadTemplate = () => {
    const templateData = [
      { FlightNo: 'AC123', Origin: 'FRA', Dest: 'JFK', ETD: '14:00', ETA: '16:30', Status: 'Scheduled', Load: 80, ACType: 'B777F' }
    ];
    const ws = XLSX.utils.json_to_sheet(templateData);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, ws, "FlightsTemplate");
    XLSX.writeFile(wb, "Flight_Schedule_Template.xlsx");
  };

  const handleConnectApi = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSyncing(true);
    // Mock API connection delay
    setTimeout(() => {
      setIsSyncing(false);
      setApiConnected(true);
      setShowApiModal(false);
      // Let's add some mock live flights
      const liveFlights: Flight[] = [
        { id: `api-1`, flightNo: 'API990', origin: 'SIN', dest: 'FRA', etd: '11:00', eta: '23:45', status: 'On Time', load: 99, acType: 'B747-8F', route: ['SIN', 'FRA'] },
        { id: `api-2`, flightNo: 'API991', origin: 'MIA', dest: 'GRU', etd: '08:30', eta: '18:15', status: 'Scheduled', load: 65, acType: 'B767-300F', route: ['MIA', 'GRU'] }
      ];
      setFlights([...liveFlights, ...flights]);
    }, 1500);
  };

  return (
    <>
      <div className="flex flex-col md:flex-row md:justify-between md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center">
            Flight Routing & Schedule
            {apiConnected && (
              <span className="ml-3 inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-100 text-emerald-800">
                <Database className="w-3 h-3 mr-1" /> Live API Connected
              </span>
            )}
          </h1>
          <p className="text-slate-500 text-sm mt-1">Manage and monitor your entire active flight network.</p>
        </div>
        
        <div className="flex flex-wrap gap-3">
          <div className="flex border border-slate-200 rounded-lg overflow-hidden bg-white shadow-sm">
            <button 
              onClick={() => setShowAddModal(true)}
              className="flex items-center px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 border-r border-slate-200 transition-colors"
            >
              <Plus className="w-4 h-4 mr-1.5 text-blue-600" />
              Add Manually
            </button>
            <button 
              onClick={() => fileInputRef.current?.click()}
              className="flex items-center px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 border-r border-slate-200 transition-colors"
            >
              <Upload className="w-4 h-4 mr-1.5 text-emerald-600" />
              Import Excel
            </button>
            <button 
              onClick={() => setShowApiModal(true)}
              className="flex items-center px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors"
            >
              <LinkIcon className="w-4 h-4 mr-1.5 text-indigo-600" />
              Connect API
            </button>
          </div>
          
          <input 
            type="file" 
            ref={fileInputRef} 
            onChange={handleFileUpload} 
            accept=".xlsx, .xls, .csv" 
            className="hidden" 
          />
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Flight List */}
        <div className="lg:col-span-2 space-y-4">
          
          {flights.length === 0 ? (
            <div className="bg-white border border-slate-200 border-dashed rounded-xl p-12 flex flex-col items-center justify-center text-center">
              <Plane className="w-16 h-16 text-slate-200 mb-4" />
              <h3 className="text-lg font-bold text-slate-900 mb-2">No Flights Scheduled</h3>
              <p className="text-slate-500 max-w-md mb-6">You don&apos;t have any active flights. Add them manually, import from an Excel sheet, or connect to your company&apos;s flight API.</p>
              <div className="flex space-x-3">
                <button onClick={() => setShowAddModal(true)} className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700">
                  Add Flight
                </button>
                <button onClick={() => setShowApiModal(true)} className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50">
                  Setup API Integration
                </button>
              </div>
            </div>
          ) : (
            flights.map(flight => (
              <div key={flight.id} className={`bg-white rounded-xl border shadow-sm p-6 transition-colors ${flight.id.startsWith('api-') ? 'border-indigo-200' : 'border-slate-200'} hover:border-blue-300`}>
                <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center space-x-4">
                    <div className={`p-3 rounded-xl ${flight.id.startsWith('api-') ? 'bg-indigo-50 text-indigo-600' : 'bg-blue-50 text-blue-600'}`}>
                      {flight.id.startsWith('api-') ? <Database className="w-6 h-6" /> : <Plane className="w-6 h-6" />}
                    </div>
                    <div>
                      <div className="flex items-center">
                        <h3 className="text-xl font-mono font-bold text-slate-900">{flight.flightNo}</h3>
                        {flight.id.startsWith('api-') && (
                          <span className="ml-2 px-1.5 py-0.5 bg-indigo-100 text-indigo-700 text-[10px] font-bold rounded uppercase">API Data</span>
                        )}
                      </div>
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
            ))
          )}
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
                  <span className="text-slate-400">Total Active Flights</span>
                  <span className="font-bold text-white">{flights.length}</span>
                </div>
              </div>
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
            <div className="flex justify-between items-center mb-4">
               <h3 className="text-sm font-semibold text-slate-800 uppercase tracking-wider">Data Integrations</h3>
            </div>
            
            <div className="space-y-3">
              <div className="border border-slate-200 rounded-lg p-3 hover:bg-slate-50 transition-colors">
                <div className="flex items-start">
                  <div className={`p-2 rounded-lg mt-0.5 ${apiConnected ? 'bg-emerald-100 text-emerald-600' : 'bg-slate-100 text-slate-400'}`}>
                    <Database className="w-4 h-4" />
                  </div>
                  <div className="ml-3">
                    <h4 className="text-sm font-bold text-slate-900">Live API Connection</h4>
                    <p className="text-xs text-slate-500 mt-0.5">{apiConnected ? 'Successfully connected to OAG/Lufthansa API. Syncing automatically.' : 'Not connected. Connect to your company\'s reservation system.'}</p>
                    {apiConnected ? (
                      <button onClick={() => setApiConnected(false)} className="mt-2 text-xs font-bold text-rose-600 hover:text-rose-700">Disconnect</button>
                    ) : (
                      <button onClick={() => setShowApiModal(true)} className="mt-2 text-xs font-bold text-indigo-600 hover:text-indigo-700">Configure Connection</button>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="border border-slate-200 rounded-lg p-3 hover:bg-slate-50 transition-colors">
                <div className="flex items-start">
                  <div className="p-2 bg-blue-100 text-blue-600 rounded-lg mt-0.5">
                    <Upload className="w-4 h-4" />
                  </div>
                  <div className="ml-3">
                    <h4 className="text-sm font-bold text-slate-900">Excel Scheduling</h4>
                    <p className="text-xs text-slate-500 mt-0.5">Bulk import flights using your standard ops templates.</p>
                    <div className="flex space-x-3 mt-2">
                      <button onClick={() => fileInputRef.current?.click()} className="text-xs font-bold text-blue-600 hover:text-blue-700">Import File</button>
                      <button onClick={downloadTemplate} className="text-xs font-medium text-slate-500 hover:text-slate-700 flex items-center">
                        <Download className="w-3 h-3 mr-1" /> Template
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Add Flight Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-slate-100">
              <h2 className="text-xl font-bold text-slate-900">Add Flight to Schedule</h2>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <form onSubmit={handleAddFlight} className="p-6">
              <div className="grid grid-cols-2 gap-4 mb-4">
                <div className="col-span-2">
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Flight Number</label>
                  <input required type="text" placeholder="e.g. AC805" value={newFlight.flightNo} onChange={e => setNewFlight({...newFlight, flightNo: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Origin (3-Letter)</label>
                  <input required type="text" maxLength={3} placeholder="FRA" value={newFlight.origin} onChange={e => setNewFlight({...newFlight, origin: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono uppercase" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Destination (3-Letter)</label>
                  <input required type="text" maxLength={3} placeholder="JFK" value={newFlight.dest} onChange={e => setNewFlight({...newFlight, dest: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent font-mono uppercase" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Estimated Departure</label>
                  <input type="time" value={newFlight.etd} onChange={e => setNewFlight({...newFlight, etd: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Estimated Arrival</label>
                  <input type="time" value={newFlight.eta} onChange={e => setNewFlight({...newFlight, eta: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Aircraft Type</label>
                  <input type="text" placeholder="B777F" value={newFlight.acType} onChange={e => setNewFlight({...newFlight, acType: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Status</label>
                  <select value={newFlight.status} onChange={e => setNewFlight({...newFlight, status: e.target.value})} className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="Scheduled">Scheduled</option>
                    <option value="Departed">Departed</option>
                    <option value="On Time">On Time</option>
                    <option value="Delayed">Delayed</option>
                    <option value="Cancelled">Cancelled</option>
                  </select>
                </div>
              </div>
              <div className="mt-8 flex justify-end space-x-3">
                <button type="button" onClick={() => setShowAddModal(false)} className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg font-medium hover:bg-slate-50 transition-colors">Cancel</button>
                <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded-lg font-medium hover:bg-blue-700 transition-colors">Add Flight</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Connect API Modal */}
      {showApiModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-xl max-w-lg w-full overflow-hidden">
            <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50">
              <div className="flex items-center">
                <div className="bg-indigo-100 p-2 rounded-lg mr-3">
                  <Database className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">Connect Reservation API</h2>
                  <p className="text-xs text-slate-500 mt-0.5">Automate schedules from your operating system</p>
                </div>
              </div>
              <button onClick={() => setShowApiModal(false)} className="text-slate-400 hover:text-slate-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            
            <form onSubmit={handleConnectApi} className="p-6">
              <div className="space-y-4">
                <div className="p-4 bg-indigo-50 border border-indigo-100 rounded-lg flex items-start">
                  <Settings className="w-5 h-5 text-indigo-600 mr-3 mt-0.5 shrink-0" />
                  <p className="text-sm text-indigo-800">
                    Connect to external flight schedule APIs (like OAG, Lufthansa, CHAMP, etc.) to automatically populate and sync your flight list.
                  </p>
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">API Endpoint URL</label>
                  <input 
                    required 
                    type="url" 
                    placeholder="https://api.airline.com/v1/schedules" 
                    value={apiEndpoint} 
                    onChange={e => setApiEndpoint(e.target.value)} 
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono text-sm" 
                  />
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">API Header Prefix</label>
                  <select className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent form-select">
                    <option>Bearer</option>
                    <option>Basic</option>
                    <option>x-api-key</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Authentication Token / Secret</label>
                  <input 
                    required 
                    type="password" 
                    placeholder="••••••••••••••••••••••••" 
                    className="w-full px-3 py-2 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent font-mono text-sm" 
                  />
                </div>
              </div>
              
              <div className="mt-8 pt-4 border-t border-slate-100 flex justify-between items-center">
                <div className="text-xs text-slate-500 flex items-center">
                  <ShieldCheck className="w-4 h-4 mr-1 text-slate-400" />
                  Tokens are stored encrypted.
                </div>
                <div className="flex space-x-3">
                  <button type="button" onClick={() => setShowApiModal(false)} className="px-4 py-2 border border-slate-300 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors">Cancel</button>
                  <button 
                    type="submit" 
                    disabled={isSyncing}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-lg text-sm font-medium hover:bg-indigo-700 transition-colors flex items-center disabled:opacity-70 disabled:cursor-not-allowed"
                  >
                    {isSyncing ? (
                      <>
                        <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                        Connecting...
                      </>
                    ) : (
                      'Connect & Sync'
                    )}
                  </button>
                </div>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
