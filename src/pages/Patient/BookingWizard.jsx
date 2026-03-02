// src/pages/Patient/BookingWizard.jsx
import React, { useState } from 'react';
import { ChevronRight, ChevronLeft, Calendar as CalendarIcon, Clock } from 'lucide-react';

const BookingWizard = () => {
  const [step, setStep] = useState(1);
  const [bookingData, setBookingData] = useState({ specialty: '', doctor: '', slot: '' });

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  return (
    <div className="max-w-4xl mx-auto mt-10 p-8 bg-white rounded-2xl shadow-xl border border-slate-100">
      <div className="mb-8">
        <h2 className="text-2xl font-bold text-slate-800">Book an Appointment</h2>
        <p className="text-slate-500 text-sm">Step {step} of 3</p>
      </div>

      {step === 1 && (
        <div className="grid grid-cols-2 gap-4 animate-in fade-in duration-300">
          {['Cardiology', 'Neurology', 'Pediatrics', 'General Medicine'].map(spec => (
            <button 
              key={spec}
              onClick={() => { setBookingData({...bookingData, specialty: spec}); nextStep(); }}
              className="p-6 border-2 border-slate-100 rounded-xl hover:border-medical-600 hover:bg-medical-50 transition-all text-left group"
            >
              <h3 className="font-bold text-slate-700 group-hover:text-medical-700">{spec}</h3>
              <p className="text-xs text-slate-400">View available specialists</p>
            </button>
          ))}
        </div>
      )}

      {step === 2 && (
        <div className="space-y-4 animate-in slide-in-from-right-4 duration-300">
          <p className="text-sm font-semibold text-slate-600 uppercase">Available Doctors in {bookingData.specialty}</p>
          <div className="space-y-2">
            {['Dr. Aris Thorne', 'Dr. Elena Vance'].map(doc => (
              <label key={doc} className="flex items-center p-4 border rounded-lg cursor-pointer hover:bg-slate-50">
                <input type="radio" name="doctor" className="w-4 h-4 text-medical-600" onChange={() => setBookingData({...bookingData, doctor: doc})} />
                <span className="ml-3 font-medium text-slate-700">{doc}</span>
              </label>
            ))}
          </div>
          <div className="flex justify-between mt-6">
            <button onClick={prevStep} className="flex items-center text-slate-500 font-medium"><ChevronLeft size={20}/> Back</button>
            <button onClick={nextStep} disabled={!bookingData.doctor} className="bg-medical-600 text-white px-6 py-2 rounded-lg disabled:opacity-50">Choose Time</button>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="text-center py-10 animate-in zoom-in-95 duration-300">
          <div className="bg-medical-50 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <CalendarIcon className="text-medical-600" />
          </div>
          <h3 className="text-xl font-bold">Confirm your visit?</h3>
          <p className="text-slate-500 mb-6">Booking with {bookingData.doctor} for {bookingData.specialty}</p>
          <button className="bg-medical-600 text-white px-10 py-3 rounded-xl font-bold shadow-lg hover:bg-medical-700 w-full md:w-auto">
            Complete Booking
          </button>
        </div>
      )}
    </div>
  );
};

export default BookingWizard;