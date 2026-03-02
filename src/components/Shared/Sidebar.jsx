import { Link, useLocation } from 'react-router-dom';
import { Home, Clipboard, Pill, CreditCard, LogOut } from 'lucide-react';

const Sidebar = () => {
  const { pathname } = useLocation();
  
  const menu = [
    { name: 'Overview', path: '/patient', icon: <Home size={20}/> },
    { name: 'Records', path: '/patient/records', icon: <Clipboard size={20}/> },
    { name: 'Medications', path: '/patient/prescriptions', icon: <Pill size={20}/> },
    { name: 'Billing', path: '/patient/billing', icon: <CreditCard size={20}/> },
  ];

  return (
    <aside className="w-64 bg-white border-r h-screen sticky top-0 flex flex-col p-6">
      <div className="mb-10 px-2">
        <h1 className="text-2xl font-black text-blue-600 tracking-tighter">MEDITRACK</h1>
      </div>
      
      <nav className="flex-1 space-y-1">
        {menu.map((item) => (
          <Link 
            key={item.path} 
            to={item.path}
            className={`flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-semibold ${
              pathname === item.path 
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-200' 
                : 'text-slate-500 hover:bg-slate-50 hover:text-blue-600'
            }`}
          >
            {item.icon}
            <span>{item.name}</span>
          </Link>
        ))}
      </nav>

      <div className="pt-6 border-t border-slate-100">
        <button className="flex items-center space-x-3 px-4 py-3 w-full text-slate-400 hover:text-red-500 transition-colors font-semibold">
          <LogOut size={20}/>
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;