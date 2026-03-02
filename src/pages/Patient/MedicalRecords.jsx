// src/pages/Patient/MedicalRecords.jsx
import { FileText, ShieldCheck, Activity } from 'lucide-react';

const MedicalRecords = () => {
  const records = [
    { date: 'Oct 12, 2025', type: 'Consultation', provider: 'Dr. Aris Thorne', note: 'Annual Physical - Stable', icon: <Activity className="text-blue-500" /> },
    { date: 'Aug 05, 2025', type: 'Immunization', provider: 'General Clinic', note: 'Influenza Vaccine', icon: <ShieldCheck className="text-emerald-500" /> },
    { date: 'Jan 20, 2025', type: 'Lab Result', provider: 'City Labs', note: 'Blood Panel - Normal', icon: <FileText className="text-amber-500" /> },
  ];

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <h1 className="text-2xl font-bold text-slate-800">Your Medical History</h1>
        <button className="bg-slate-100 px-4 py-2 rounded-lg text-sm font-medium hover:bg-slate-200 transition-colors">
          Download All (PDF)
        </button>
      </div>

      <div className="relative border-l-2 border-slate-200 ml-4 space-y-10">
        {records.map((record, index) => (
          <div key={index} className="relative pl-8">
            {/* The Timeline Dot */}
            <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-white border-2 border-medical-600 shadow-sm" />
            
            <div className="bg-white p-5 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">{record.date}</span>
                <span className="px-3 py-1 bg-slate-50 rounded-full text-xs font-semibold text-slate-600 uppercase italic">
                  {record.type}
                </span>
              </div>
              <div className="flex items-start space-x-4">
                <div className="p-2 bg-slate-50 rounded-lg">{record.icon}</div>
                <div>
                  <h3 className="font-bold text-slate-800">{record.provider}</h3>
                  <p className="text-slate-600 text-sm mt-1">{record.note}</p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default MedicalRecords;