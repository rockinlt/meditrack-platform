import React from 'react';

const EHR = () => {
  return (
    <div className="p-6 bg-white rounded-xl border border-slate-200 shadow-sm">
      <div className="border-b pb-4 mb-6 flex justify-between items-center">
        <h2 className="text-xl font-bold">Patient Clinical Record</h2>
        <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-bold uppercase">Record Verified</span>
      </div>
      
      <div className="grid grid-cols-2 gap-8 text-sm">
        <div>
          <h4 className="font-bold text-slate-400 uppercase text-[10px] mb-2">Social History</h4>
          <p className="text-slate-700 bg-slate-50 p-3 rounded-lg">Non-smoker, active lifestyle, moderate caffeine intake.</p>
        </div>
        <div>
          <h4 className="font-bold text-slate-400 uppercase text-[10px] mb-2">Known Allergies</h4>
          <p className="text-red-700 bg-red-50 p-3 rounded-lg font-semibold">Penicillin, Peanuts</p>
        </div>
      </div>
    </div>
  );
};

export default EHR;