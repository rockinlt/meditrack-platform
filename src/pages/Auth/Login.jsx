import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Lock, Mail, User, ShieldCheck } from 'lucide-react';

const Login = () => {
  const [role, setRole] = useState('patient'); // State to balance roles
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    // Logic: If role is patient, go to patient dashboard, else staff dashboard
    if (role === 'patient') {
      navigate('/PatientDashboard'); // Matches your PatientDashboard route
    } else {
      navigate('/staff/schedule'); // Or wherever your staff entry is
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
        
        <div className="text-center mb-6">
          <h1 className="text-3xl font-black text-blue-600 mb-2 tracking-tight">MEDITRACK</h1>
          <p className="text-slate-500 text-sm">Select your portal to continue</p>
        </div>

        {/* Role Selector Tabs */}
        <div className="flex bg-slate-100 p-1 rounded-2xl mb-8">
          <button 
            onClick={() => setRole('patient')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all ${role === 'patient' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
          >
            <User size={16} /> Patient
          </button>
          <button 
            onClick={() => setRole('staff')}
            className={`flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl text-sm font-bold transition-all ${role === 'staff' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500'}`}
          >
            <ShieldCheck size={16} /> Medical Staff
          </button>
        </div>

        <form className="space-y-4" onSubmit={handleLogin}>
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">
              {role === 'patient' ? 'Email Address' : 'Staff Email / ID'}
            </label>
            <div className="relative">
              <Mail className="absolute left-4 top-3.5 text-slate-400" size={18} />
              <input 
                required
                type="email" 
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-transparent rounded-xl focus:border-blue-500 focus:bg-white outline-none transition-all" 
                placeholder={role === 'patient' ? "name@example.com" : "dr.smith@hospital.com"} 
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1">Password</label>
            <div className="relative">
              <Lock className="absolute left-4 top-3.5 text-slate-400" size={18} />
              <input 
                required
                type="password" 
                className="w-full pl-12 pr-4 py-3.5 bg-slate-50 border-2 border-transparent rounded-xl focus:border-blue-500 focus:bg-white outline-none transition-all" 
                placeholder="••••••••" 
              />
            </div>
          </div>

          <div className="flex justify-end">
            <Link to="/recovery" className="text-xs text-blue-600 hover:underline font-bold uppercase tracking-wider">Forgot password?</Link>
          </div>

          <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 hover:-translate-y-0.5 active:translate-y-0 transition-all shadow-lg shadow-blue-200">
            Access {role === 'patient' ? 'Health Records' : 'Staff Portal'}
          </button>
        </form>

        <p className="text-center mt-8 text-slate-500 text-sm">
          New to MediTrack? <Link to="/register" className="text-blue-600 font-bold hover:underline">Create Account</Link>
        </p>
      </div>
    </div>
  );
};

export default Login;