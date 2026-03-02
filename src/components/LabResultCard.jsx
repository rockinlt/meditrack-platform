// src/components/LabResultCard.jsx (Reusable component)
const LabResultCard = ({ testName, value, unit, rangeMin, rangeMax }) => {
  const isOut = value < rangeMin || value > rangeMax;
  
  return (
    <div className="bg-white p-4 border rounded-xl mb-4">
      <div className="flex justify-between items-center mb-4">
        <h4 className="font-bold text-slate-700">{testName}</h4>
        {isOut && <span className="flex items-center text-red-500 text-xs font-bold"><AlertCircle size={14} className="mr-1"/> ACTION REQUIRED</span>}
      </div>
      <div className="text-3xl font-light mb-2">{value} <span className="text-sm font-normal text-slate-400">{unit}</span></div>
      <div className="relative h-4 bg-slate-100 rounded-full flex items-center px-1">
         {/* Normal Range Box */}
         <div className="absolute h-2 bg-emerald-200 rounded-full" style={{ left: '30%', right: '30%' }} />
         {/* Current Value Marker */}
         <div className="absolute w-1 h-4 bg-slate-900 z-10" style={{ left: '45%' }} />
      </div>
      <div className="flex justify-between text-[10px] text-slate-400 mt-1 uppercase font-bold">
        <span>Low</span>
        <span>Normal Range ({rangeMin}-{rangeMax})</span>
        <span>High</span>
      </div>
    </div>
  );
};