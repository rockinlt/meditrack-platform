import React from 'react';
import { HelpCircle, MessageSquare, Phone } from 'lucide-react';

const Support = () => (
  <div className="max-w-4xl mx-auto space-y-8">
    <div className="text-center">
      <h1 className="text-3xl font-bold text-slate-900">How can we help?</h1>
      <p className="text-slate-500">24/7 Technical and Medical Support</p>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {[
        { icon: <HelpCircle />, title: "FAQs", desc: "Common questions" },
        { icon: <MessageSquare />, title: "Live Chat", desc: "Speak to an agent" },
        { icon: <Phone />, title: "Emergency", desc: "Immediate help" },
      ].map((item, i) => (
        <div key={i} className="bg-white p-6 rounded-2xl border border-slate-100 text-center hover:shadow-lg transition-all cursor-pointer">
          <div className="w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
            {item.icon}
          </div>
          <h3 className="font-bold text-slate-800">{item.title}</h3>
          <p className="text-sm text-slate-400">{item.desc}</p>
        </div>
      ))}
    </div>
  </div>
);

export default Support;