import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Mail } from 'lucide-react';

const Recovery = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="max-w-md w-full bg-white rounded-3xl shadow-xl p-8 border border-slate-100">
        <Link to="/login" className="inline-flex items-center text-sm text-slate-400 hover:text-blue-600 mb-6 transition-colors">
          <ArrowLeft size={16} className="mr-2" /> Back to login
        </Link>
        
        <h2 className="text-2xl font-bold text-slate-800 mb-2">Reset Password</h2>
        <p className="text-slate-500 mb-8 text-sm">Enter your email and we'll send you a recovery link.</p>

        <form className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-slate-700 mb-1 text-center">Registered Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 text-slate-400" size={18} />
              <input type="email" className="w-full pl-10 pr-4 py-3 bg-slate-50 border-none rounded-xl focus:ring-2 focus:ring-blue-500 outline-none text-center" placeholder="email@hospital.com" />
            </div>
          </div>

          <button className="w-full bg-blue-600 text-white py-4 rounded-xl font-bold hover:bg-blue-700 transition-all">
            Send Reset Link
          </button>
        </form>
      </div>
    </div>
  );
};

export default Recovery;