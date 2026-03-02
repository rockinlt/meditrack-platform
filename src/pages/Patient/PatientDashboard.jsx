import React from 'react';
import { 
  Activity, Calendar, FileText, Clock, 
  TrendingUp, Droplets, Thermometer, ChevronRight,
  Download, ExternalLink
} from 'lucide-react';

const PatientDashboard = () => {
  return (
    <div className="p-6 bg-[#f8fafc] min-h-screen font-sans">
      {/* 1. Header with Quick Actions */}
      <header className="flex flex-col md:flex-row md:items-center justify-between mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 tracking-tight">Welcome back, Alex</h1>
          <p className="text-slate-500 font-medium">Your health overview is up to date for today.</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200 text-slate-700 font-semibold shadow-sm hover:bg-slate-50 transition-all cursor-pointer">
            <Download size={18} /> Export Data
          </button>
          <button className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-xl text-white font-semibold shadow-lg shadow-blue-100 hover:bg-blue-700 transition-all cursor-pointer">
            Book Appointment
          </button>
        </div>
      </header>

      {/* 2. Advanced Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <StatCard icon={<Activity size={20} />} label="Heart Rate" value="72 bpm" trend="+2% from last week" color="blue" />
        <StatCard icon={<Droplets size={20} />} label="Blood Sugar" value="98 mg/dL" trend="Stable" color="emerald" />
        <StatCard icon={<Thermometer size={20} />} label="Body Temp" value="98.6 °F" trend="Normal" color="orange" />
        <StatCard icon={<Calendar size={20} />} label="Next Visit" value="Oct 24" trend="Dr. Sarah Jenkins" color="purple" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* 3. Left Column: Appointments & Labs (2/3 width) */}
        <div className="lg:col-span-2 space-y-8">
          
          {/* Upcoming Consultations */}
          <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-slate-800">Upcoming Consultations</h2>
              <button className="text-blue-600 text-sm font-bold hover:underline">View All</button>
            </div>
            
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-blue-50/50 rounded-2xl border border-blue-100 group hover:bg-blue-50 transition-all cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="h-12 w-12 bg-blue-600 rounded-full flex items-center justify-center text-white font-bold">SJ</div>
                  <div>
                    <h3 className="font-bold text-slate-900">Dr. Sarah Jenkins</h3>
                    <p className="text-sm text-slate-600">Cardiology • Central Hospital</p>
                  </div>
                </div>
                <div className="text-right flex items-center gap-4">
                  <div>
                    <p className="font-bold text-slate-900">Today, 2:30 PM</p>
                    <p className="text-xs text-blue-600 font-bold uppercase">In-Person Visit</p>
                  </div>
                  <ChevronRight size={20} className="text-slate-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </section>

          {/* Recent Lab Results */}
          <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <h2 className="text-xl font-bold text-slate-800 mb-6">Recent Lab Results</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="text-slate-400 text-sm font-medium border-b border-slate-50">
                    <th className="pb-4">Test Name</th>
                    <th className="pb-4">Date</th>
                    <th className="pb-4">Status</th>
                    <th className="pb-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  <LabRow name="Complete Blood Count" date="Oct 12, 2023" status="Normal" color="emerald" />
                  <LabRow name="Lipid Panel" date="Oct 05, 2023" status="Review Required" color="orange" />
                  <LabRow name="Thyroid TSH" date="Sep 28, 2023" status="Normal" color="emerald" />
                </tbody>
              </table>
            </div>
          </section>
        </div>

        {/* 4. Right Column: Medication & Health Score (1/3 width) */}
        <div className="space-y-8">
          {/* Daily Medications */}
          <section className="bg-white rounded-2xl p-6 shadow-sm border border-slate-100">
            <div className="flex items-center gap-2 mb-6">
              <Clock className="text-orange-500" size={20} />
              <h2 className="text-xl font-bold text-slate-800">Daily Meds</h2>
            </div>
            <div className="space-y-4">
              <MedicationItem name="Lisinopril" dose="10mg" time="8:00 AM" taken={true} />
              <MedicationItem name="Atorvastatin" dose="20mg" time="9:00 PM" taken={false} />
              <MedicationItem name="Vitamin D3" dose="1000 IU" time="With Lunch" taken={false} />
            </div>
          </section>

          {/* Health Tip Card */}
          <section className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl p-6 text-white shadow-lg shadow-blue-200">
            <TrendingUp className="mb-4 opacity-80" />
            <h3 className="text-lg font-bold mb-2">Health Tip</h3>
            <p className="text-blue-100 text-sm leading-relaxed mb-4">
              Your step count is 15% higher than last week. Keep this pace to reach your cardio goals!
            </p>
            <button className="w-full bg-white/20 hover:bg-white/30 py-2 rounded-lg text-sm font-bold transition-colors">
              Read More
            </button>
          </section>
        </div>

      </div>
    </div>
  );
};

// Reusable Components
const StatCard = ({ icon, label, value, trend, color }) => {
  const colors = {
    blue: "bg-blue-50 text-blue-600 border-blue-100",
    emerald: "bg-emerald-50 text-emerald-600 border-emerald-100",
    orange: "bg-orange-50 text-orange-600 border-orange-100",
    purple: "bg-purple-50 text-purple-600 border-purple-100",
  };
  return (
    <div className="bg-white p-5 rounded-2xl shadow-sm border border-slate-100 hover:scale-[1.02] transition-transform duration-300">
      <div className={`${colors[color]} w-12 h-12 rounded-xl flex items-center justify-center mb-4 border`}>
        {icon}
      </div>
      <p className="text-sm font-semibold text-slate-500">{label}</p>
      <h3 className="text-2xl font-black text-slate-900 mt-1">{value}</h3>
      <p className="text-xs font-bold text-slate-400 mt-2 flex items-center gap-1 italic">
        {trend}
      </p>
    </div>
  );
};

const LabRow = ({ name, date, status, color }) => (
  <tr className="group hover:bg-slate-50 transition-colors">
    <td className="py-4 font-bold text-slate-800">{name}</td>
    <td className="py-4 text-slate-500 text-sm">{date}</td>
    <td className="py-4">
      <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${color === 'emerald' ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'}`}>
        {status}
      </span>
    </td>
    <td className="py-4 text-right">
      <button className="text-slate-400 hover:text-blue-600 transition-colors">
        <ExternalLink size={18} />
      </button>
    </td>
  </tr>
);

const MedicationItem = ({ name, dose, time, taken }) => (
  <div className="flex items-center justify-between p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
    <div className="flex items-center gap-3">
      <div className={`h-2 w-2 rounded-full ${taken ? 'bg-emerald-500' : 'bg-slate-300 animate-pulse'}`}></div>
      <div>
        <p className="font-bold text-slate-800 text-sm">{name}</p>
        <p className="text-xs text-slate-500">{dose} • {time}</p>
      </div>
    </div>
    {taken ? (
       <span className="text-[10px] font-black text-emerald-600 uppercase">Taken</span>
    ) : (
      <button className="text-[10px] font-black text-blue-600 uppercase hover:underline">Mark Taken</button>
    )}
  </div>
);

export default PatientDashboard;