// src/pages/Patient/TelehealthRoom.jsx
import { Mic, Video, PhoneOff, MessageSquare } from 'lucide-react';

const TelehealthRoom = () => {
  return (
    <div className="h-[calc(100vh-120px)] bg-slate-900 rounded-3xl overflow-hidden relative flex">
      <div className="flex-1 relative">
        {/* Doctor's Video (Main) */}
        <div className="w-full h-full bg-slate-800 flex items-center justify-center">
          <p className="text-slate-500 italic font-light">Connecting to Dr. Thorne...</p>
        </div>
        
        {/* Patient's Video (PIP) */}
        <div className="absolute top-6 right-6 w-48 h-32 bg-slate-700 rounded-xl border-2 border-slate-600 shadow-2xl" />

        {/* Controls */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex space-x-4">
          <button className="p-4 bg-slate-800 text-white rounded-full hover:bg-slate-700"><Mic/></button>
          <button className="p-4 bg-slate-800 text-white rounded-full hover:bg-slate-700"><Video/></button>
          <button className="p-4 bg-red-600 text-white rounded-full hover:bg-red-700 px-8 flex items-center space-x-2">
            <PhoneOff size={20}/> <span>End Call</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default TelehealthRoom;