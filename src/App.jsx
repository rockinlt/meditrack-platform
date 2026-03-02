import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import { PatientLayout } from './layouts/PatientLayout';

// Pages
import PatientDashboard from './pages/Patient/PatientDashboard';
import MedicalRecords from './pages/Patient/MedicalRecords';
import Billing from './pages/Patient/Billing';

<Route path="/patient" element={<PatientLayout />}>
  <Route index element={<PatientDashboard />} />
  <Route path="records" element={<MedicalRecords />} />
  <Route path="billing" element={<Billing />} />
  <Route path="prescriptions" element={<div>Prescriptions Page</div>} /> {/* Add this */}
</Route>

// Auth Pages (Make sure these match your file names exactly!)
import Login from './pages/Auth/Login';
import Register from './pages/Auth/Register';
import Recovery from './pages/Auth/Recovery';

export default function App() {
  return (
    <Routes>
      {/* Auth Routes */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route path="/recovery" element={<Recovery />} />
      
      {/* The "Parent" route for the Portal */}
      <Route path="/patient" element={<PatientLayout />}>
        {/* The "Child" routes */}
        <Route index element={<PatientDashboard />} />
        <Route path="records" element={<MedicalRecords />} />
        <Route path="billing" element={<Billing />} />
      </Route>

      {/* Redirect root to patient for testing */}
      <Route path="/" element={<Navigate to="/patient" replace />} />
    </Routes>
  );
}