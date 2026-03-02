import { Link } from 'react-router-dom';

const NotFound = () => (
  <div className="h-screen flex flex-col items-center justify-center text-center p-6">
    <h1 className="text-9xl font-black text-slate-100 absolute -z-10">404</h1>
    <div className="bg-white p-8 rounded-3xl shadow-xl border max-w-md">
      <h2 className="text-2xl font-bold text-slate-800 mb-2">Lost in the Hospital?</h2>
      <p className="text-slate-500 mb-6">We couldn't find the medical record or page you're looking for.</p>
      <Link to="/" className="bg-medical-600 text-white px-6 py-3 rounded-xl font-bold hover:bg-medical-700">
        Return to Dashboard
      </Link>
    </div>
  </div>
);

export default NotFound;