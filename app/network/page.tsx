'use client';

import React from 'react';
import { GlobalMap } from '@/components/cargo/GlobalMap';
import { Plane, Activity, AlertTriangle, ShieldCheck, Zap, Globe, TrendingUp, Clock } from 'lucide-react';
import { motion } from 'motion/react';

export default function NetworkCommandCenter() {
  return (
    <div className="h-full flex flex-col space-y-6">
      <div className="flex justify-between items-end print:hidden">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight flex items-center">
            <Globe className="w-6 h-6 mr-2 text-blue-600" />
            Global Command Center
          </h1>
          <p className="text-slate-500 text-sm mt-1">Real-time AI-powered network visualization and route optimization.</p>
        </div>
        <div className="flex gap-3">
          <button className="px-4 py-2 bg-white border border-slate-200 text-slate-700 rounded-lg text-sm font-medium hover:bg-slate-50 transition-colors flex items-center shadow-sm">
            <Clock className="w-4 h-4 mr-2" />
            Last 24 Hours
          </button>
          <button className="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-medium hover:bg-blue-700 transition-colors flex items-center shadow-sm">
            <Zap className="w-4 h-4 mr-2" />
            Optimize Routes
          </button>
        </div>
      </div>

      {/* Main Map Area */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <GlobalMap />
        </div>
        
        {/* AI Insights Panel */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4 flex items-center">
              <Zap className="w-4 h-4 mr-2 text-amber-500" />
              AI Insights
            </h3>
            
            <div className="space-y-4">
              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="p-3 bg-red-50 border border-red-100 rounded-xl"
              >
                <div className="flex items-start">
                  <AlertTriangle className="w-4 h-4 text-red-600 mt-0.5 mr-2 shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-red-900">Weather Disruption</h4>
                    <p className="text-xs text-red-700 mt-1">Heavy snow expected at ORD (Chicago). 3 active AWBs affected. Rerouting suggested via JFK.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="p-3 bg-emerald-50 border border-emerald-100 rounded-xl"
              >
                <div className="flex items-start">
                  <TrendingUp className="w-4 h-4 text-emerald-600 mt-0.5 mr-2 shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-emerald-900">Yield Optimization</h4>
                    <p className="text-xs text-emerald-700 mt-1">Capacity available on flight LH796 (FRA-HKG). Recommend accepting standby cargo at +15% premium.</p>
                  </div>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="p-3 bg-blue-50 border border-blue-100 rounded-xl"
              >
                <div className="flex items-start">
                  <ShieldCheck className="w-4 h-4 text-blue-600 mt-0.5 mr-2 shrink-0" />
                  <div>
                    <h4 className="text-sm font-semibold text-blue-900">Customs Clearance</h4>
                    <p className="text-xs text-blue-700 mt-1">All pre-clearance documents for flight EK404 verified and approved by destination customs.</p>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5">
            <h3 className="text-sm font-bold text-slate-800 uppercase tracking-wider mb-4">Live Metrics</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs text-slate-500 font-medium mb-1">Active Flights</div>
                <div className="text-2xl font-bold text-slate-900">124</div>
              </div>
              <div>
                <div className="text-xs text-slate-500 font-medium mb-1">Tonnage in Air</div>
                <div className="text-2xl font-bold text-slate-900">8,450<span className="text-sm text-slate-500 font-normal ml-1">kg</span></div>
              </div>
              <div>
                <div className="text-xs text-slate-500 font-medium mb-1">On-Time Perf.</div>
                <div className="text-2xl font-bold text-emerald-600">94.2%</div>
              </div>
              <div>
                <div className="text-xs text-slate-500 font-medium mb-1">Carbon Offset</div>
                <div className="text-2xl font-bold text-blue-600">12.4<span className="text-sm text-blue-500 font-normal ml-1">t</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      {/* Active Flights Table */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-200 bg-slate-50 flex justify-between items-center">
          <h3 className="font-bold text-slate-800 flex items-center">
            <Plane className="w-4 h-4 mr-2 text-slate-500" />
            Critical Active Routes
          </h3>
          <button className="text-sm text-blue-600 font-medium hover:text-blue-700">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-slate-500 uppercase bg-slate-50 border-b border-slate-200">
              <tr>
                <th className="px-6 py-3 font-medium">Flight</th>
                <th className="px-6 py-3 font-medium">Route</th>
                <th className="px-6 py-3 font-medium">Status</th>
                <th className="px-6 py-3 font-medium">Cargo Load</th>
                <th className="px-6 py-3 font-medium">ETA</th>
                <th className="px-6 py-3 font-medium text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900">BA117</td>
                <td className="px-6 py-4 text-slate-600">LHR <span className="mx-1 text-slate-300">→</span> JFK</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 text-emerald-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 mr-1.5"></span> In Air
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-600">14,200 kg (85%)</td>
                <td className="px-6 py-4 text-slate-600">14:30 EST</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-blue-600 hover:text-blue-800 font-medium">Track</button>
                </td>
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900">EK404</td>
                <td className="px-6 py-4 text-slate-600">DXB <span className="mx-1 text-slate-300">→</span> SIN</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-red-100 text-red-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500 mr-1.5"></span> Delayed
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-600">8,500 kg (60%)</td>
                <td className="px-6 py-4 text-slate-600">22:15 SGT <span className="text-red-500 text-xs ml-1">(+2h)</span></td>
                <td className="px-6 py-4 text-right">
                  <button className="text-blue-600 hover:text-blue-800 font-medium">Reroute</button>
                </td>
              </tr>
              <tr className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4 font-medium text-slate-900">LH796</td>
                <td className="px-6 py-4 text-slate-600">FRA <span className="mx-1 text-slate-300">→</span> HKG</td>
                <td className="px-6 py-4">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-500 mr-1.5"></span> Boarding
                  </span>
                </td>
                <td className="px-6 py-4 text-slate-600">22,100 kg (98%)</td>
                <td className="px-6 py-4 text-slate-600">08:45 HKT</td>
                <td className="px-6 py-4 text-right">
                  <button className="text-blue-600 hover:text-blue-800 font-medium">Manifest</button>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
