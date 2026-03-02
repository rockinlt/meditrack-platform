import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '../components/Shared/Sidebar';

export const PatientLayout = () => {
  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* 1. Sidebar stays fixed on the left */}
      <Sidebar /> 

      {/* 2. Main Content Area on the right */}
      <main className="flex-1 overflow-y-auto">
        {/* This is where PatientDashboard, MedicalRecords, etc. appear */}
        <Outlet /> 
      </main>
    </div>
  );
};