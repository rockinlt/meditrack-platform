// src/pages/Patient/Prescriptions.jsx
import { Pill, AlertCircle, RefreshCw } from 'lucide-react';

const PrescriptionManager = () => {
  const meds = [
    { name: 'Lisinopril', dose: '10mg', frequency: 'Once daily', remaining: 5, status: 'low' },
    { name: 'Metformin', dose: '500mg', frequency: 'Twice daily', remaining: 24, status: 'ok' }
  ];

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-slate-800 mb-6">Active Prescriptions</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {meds.map((med) => (
          <div key={med.name} className="bg-white border rounded-2xl p-6 shadow-sm relative overflow-hidden">
            {med.status === 'low' && (
              <div className="absolute top-0 right-0 bg-red-500 text-white px-3 py-1 text-xs font-bold uppercase">
                Low Stock
              </div>
            )}
            <div className="flex items-center space-x-4 mb-4">
              <div className="p-3 bg-blue-50 rounded-full text-blue-600"><Pill /></div>
              <div>
                <h3 className="text-lg font-bold">{med.name}</h3>
                <p className="text-sm text-slate-500">{med.dose} — {med.frequency}</p>
              </div>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span>Supply Remaining</span>
                <span className={med.status === 'low' ? 'text-red-600' : 'text-slate-600'}>{med.remaining} Days</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full">
                <div 
                  className={`h-2 rounded-full ${med.status === 'low' ? 'bg-red-500' : 'bg-medical-600'}`} 
                  style={{ width: `${(med.remaining / 30) * 100}%` }}
                />
              </div>
            </div>
            <button className="mt-6 w-full flex items-center justify-center space-x-2 bg-slate-900 text-white py-2 rounded-lg hover:bg-slate-800 transition-colors">
              <RefreshCw size={18} />
              <span>Request Refill</span>
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PrescriptionManager;