const Schedule = () => (
  <div className="p-6 bg-white rounded-2xl border shadow-sm">
    <h2 className="text-xl font-bold mb-6">Today's Appointment Queue</h2>
    <div className="space-y-0 divide-y">
      {[
        { time: '09:00 AM', name: 'James Wilson', reason: 'Post-Op Checkup', status: 'In Waiting' },
        { time: '09:30 AM', name: 'Maria Garcia', reason: 'Hypertension Follow-up', status: 'Confirmed' },
        { time: '10:15 AM', name: 'Robert Chen', reason: 'New Patient Intake', status: 'Confirmed' }
      ].map((apt, i) => (
        <div key={i} className="py-4 flex items-center justify-between group">
          <div className="flex items-center space-x-6">
            <span className="text-sm font-black text-medical-600 w-20">{apt.time}</span>
            <div>
              <p className="font-bold text-slate-800 group-hover:text-medical-700 transition-colors">{apt.name}</p>
              <p className="text-xs text-slate-500">{apt.reason}</p>
            </div>
          </div>
          <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${
            apt.status === 'In Waiting' ? 'bg-amber-100 text-amber-700' : 'bg-slate-100 text-slate-600'
          }`}>
            {apt.status}
          </span>
        </div>
      ))}
    </div>
  </div>
);

export default Schedule;