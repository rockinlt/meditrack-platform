// src/pages/Patient/Billing.jsx
import React from 'react';
import { CreditCard, Download, CheckCircle } from 'lucide-react';
import { Button } from '../../components/UI/Button'; // Importing from our UI folder

const BillingPage = () => {
  const invoices = [
    { id: 'INV-001', date: 'Feb 15, 2026', service: 'General Consultation', amount: '$150.00', status: 'Paid' },
    { id: 'INV-002', date: 'Jan 10, 2026', service: 'Blood Lab Work', amount: '$85.00', status: 'Pending' },
  ];

  return (
    <div className="space-y-8">
      <header>
        <h1 className="text-2xl font-bold text-slate-800">Billing & Payments</h1>
        <p className="text-slate-500 text-sm">Manage your invoices and insurance coverage.</p>
      </header>

      {/* Insurance Quick-View Card */}
      <div className="bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl p-6 text-white shadow-xl shadow-blue-200">
        <div className="flex justify-between items-start mb-10">
          <div>
            <p className="text-blue-100 text-xs font-bold uppercase tracking-widest">Primary Insurance</p>
            <h2 className="text-xl font-bold">BlueShield Healthcare</h2>
          </div>
          <CheckCircle className="text-blue-200" />
        </div>
        <div className="flex justify-between items-end">
          <div>
            <p className="text-blue-100 text-xs">Member ID</p>
            <p className="font-mono text-lg">BS-992033481</p>
          </div>
          <div className="text-right">
            <p className="text-blue-100 text-xs">Coverage</p>
            <p className="font-bold">Active</p>
          </div>
        </div>
      </div>

      {/* Invoice Table */}
      <div className="bg-white rounded-xl border border-slate-100 shadow-sm overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-100">
            <tr>
              <th className="p-4 text-xs font-bold text-slate-500 uppercase">Invoice</th>
              <th className="p-4 text-xs font-bold text-slate-500 uppercase">Service</th>
              <th className="p-4 text-xs font-bold text-slate-500 uppercase">Amount</th>
              <th className="p-4 text-xs font-bold text-slate-500 uppercase text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-50">
            {invoices.map((inv) => (
              <tr key={inv.id} className="hover:bg-slate-50/50">
                <td className="p-4 text-sm font-medium text-slate-700">{inv.id}</td>
                <td className="p-4 text-sm text-slate-600">{inv.service}</td>
                <td className="p-4 text-sm font-bold text-slate-900">{inv.amount}</td>
                <td className="p-4 text-right">
                  <Button variant="secondary" className="text-xs py-1 px-3">
                    <Download size={14} className="mr-1 inline" /> PDF
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BillingPage;