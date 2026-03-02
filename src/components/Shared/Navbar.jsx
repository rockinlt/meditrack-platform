import { Bell, UserCircle } from 'lucide-react';

export const Navbar = ({ title }) => (
  <header className="h-16 bg-white border-b border-slate-100 flex items-center justify-between px-8 sticky top-0 z-10">
    <h2 className="text-lg font-bold text-slate-800">{title}</h2>
    <div className="flex items-center space-x-6">
      <button className="relative text-slate-500 hover:text-medical-600">
        <Bell size={22} />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-emergency text-white text-[10px] rounded-full flex items-center justify-center font-bold">3</span>
      </button>
      <div className="flex items-center space-x-3 border-l pl-6">
        <div className="text-right hidden sm:block">
          <p className="text-sm font-bold text-slate-800">Alex Johnson</p>
          <p className="text-xs text-slate-500 italic">Patient ID: #22941</p>
        </div>
        <UserCircle size={32} className="text-slate-300" />
      </div>
    </div>
  </header>
);