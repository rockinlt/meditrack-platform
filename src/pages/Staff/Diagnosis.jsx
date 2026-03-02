import React from 'react';

const Diagnosis = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-white p-8 rounded-3xl border shadow-sm">
        <h2 className="text-xl font-bold border-b pb-4 mb-6">Patient Encounter: March 01, 2026</h2>
        
        <div className="space-y-6">
          <div>
            <label className="block text-xs font-black text-slate-400 uppercase mb-2">Clinical Diagnosis</label>
            <textarea className="w-full p-4 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none h-32" placeholder="Enter ICD-10 codes or diagnosis details..."></textarea>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase mb-2">Medication</label>
              <input type="text" className="w-full p-3 bg-slate-50 border-none rounded-lg" placeholder="e.g. Amoxicillin" />
            </div>
            <div>
              <label className="block text-xs font-black text-slate-400 uppercase mb-2">Dosage</label>
              <input type="text" className="w-full p-3 bg-slate-50 border-none rounded-lg" placeholder="500mg" />
            </div>
          </div>

          <button className="w-full bg-slate-900 text-white py-4 rounded-2xl font-bold hover:bg-slate-800 transition-all shadow-lg">
            Authorize & Send to Pharmacy
          </button>
        </div>
      </div>
    </div>
  );
};

export default Diagnosis;