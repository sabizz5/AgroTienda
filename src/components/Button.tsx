import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'whatsapp';
  fullWidth?: boolean;
  children: React.ReactNode;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  fullWidth = false, 
  children, 
  className = '', 
  ...props 
}) => {
  const baseStyles = "inline-flex items-center justify-center rounded-lg font-bold transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-primary text-earth-dark hover:bg-primary-hover shadow-lg hover:shadow-primary/30 focus:ring-primary",
    secondary: "bg-earth-dark text-white hover:bg-earth-brown focus:ring-earth-dark",
    outline: "bg-white/10 backdrop-blur-sm text-white border border-white/20 hover:bg-white/20 focus:ring-white",
    whatsapp: "bg-[#25D366] text-white hover:bg-[#20b858] shadow-lg hover:shadow-xl focus:ring-[#25D366]"
  };

  const widthClass = fullWidth ? "w-full" : "";
  const sizeClass = "px-6 py-3 text-base md:px-8 md:py-3.5";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${sizeClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
