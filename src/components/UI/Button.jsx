// src/components/UI/Button.jsx
export const Button = ({ children, variant = 'primary', className, ...props }) => {
  const variants = {
    primary: 'bg-medical-600 text-white hover:bg-medical-700 shadow-md shadow-blue-100',
    secondary: 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-50',
    danger: 'bg-red-600 text-white hover:bg-red-700',
  };

  return (
    <button 
      className={`px-4 py-2 rounded-lg font-semibold transition-all active:scale-95 disabled:opacity-50 ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};