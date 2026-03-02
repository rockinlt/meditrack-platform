export const input =({label, ...props})=> (
    <div className="flex flex-col space-y-1.5 w-full">
{label && <label className="text-sm font-semibold text-slate-700">{label}</label>}
    <input 
      className="px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-medical-600 focus:border-transparent outline-none transition-all placeholder:text-slate-400" 
      {...props} 
    />
    </div>
);