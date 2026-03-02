import React from 'react';
import { Users, Bed, TrendingUp, AlertTriangle } from 'lucide-react';

const Overview = () => {
  const stats = [
    { label: "Active Patients", value: "1,284", icon: <Users />, color: "text-blue-600" },
    { label: "Bed Occupancy", value: "82%", icon: <Bed />, color: "text-emerald-600" },
    { label: "ER Wait Time", value: "14m", icon: <TrendingUp />, color: "text-amber-600" },
    { label: "Urgent Alerts", value: "3", icon: <AlertTriangle />, color: "text-red-600" },
  ];

  return (
    <div className="space-y-6 animate-in fade-in duration-700">
      <h1 className="text-2xl font-bold text-slate-800">Hospital Executive Overview</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {stats.map((s, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm">
            <div className={`p-3 rounded-lg w-fit mb-4 bg-slate-50 ${s.color}`}>{s.icon}</div>
            <p className="text-sm text-slate-500 font-medium">{s.label}</p>
            <p className="text-2xl font-bold text-slate-900">{s.value}</p>
          </div>
        ))}
      </div>

      <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm h-64 flex items-center justify-center">
        <p className="text-slate-400 italic font-light tracking-wide underline decoration-blue-200 decoration-2">Analytics Chart Engine Loading...</p>
      </div>
    </div>
  );
};

export default Overview;