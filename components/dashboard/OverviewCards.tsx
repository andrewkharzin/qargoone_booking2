import React from 'react';
import { Package, PlaneTakeoff, Weight, TrendingUp } from 'lucide-react';

export function OverviewCards() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <Card 
        title="Active Bookings" 
        value="1,248" 
        trend="+12%" 
        trendUp={true} 
        icon={<Package className="text-blue-500" />} 
      />
      <Card 
        title="Tonnage (MT)" 
        value="8,450" 
        trend="+5.4%" 
        trendUp={true} 
        icon={<Weight className="text-emerald-500" />} 
      />
      <Card 
        title="Flights Today" 
        value="42" 
        trend="-2" 
        trendUp={false} 
        icon={<PlaneTakeoff className="text-indigo-500" />} 
      />
      <Card 
        title="Revenue (YTD)" 
        value="$12.4M" 
        trend="+18%" 
        trendUp={true} 
        icon={<TrendingUp className="text-amber-500" />} 
      />
    </div>
  );
}

function Card({ title, value, trend, trendUp, icon }: { title: string, value: string, trend: string, trendUp: boolean, icon: React.ReactNode }) {
  return (
    <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <h3 className="text-sm font-medium text-slate-500">{title}</h3>
        <div className="p-2 bg-slate-50 rounded-lg">{icon}</div>
      </div>
      <div className="flex items-baseline gap-2">
        <span className="text-3xl font-bold text-slate-900 tracking-tight">{value}</span>
        <span className={`text-sm font-medium ${trendUp ? 'text-emerald-600' : 'text-rose-600'}`}>
          {trend}
        </span>
      </div>
    </div>
  );
}
