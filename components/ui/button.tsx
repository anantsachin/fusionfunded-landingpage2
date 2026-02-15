'use client';
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  className?: string;
  fullWidth?: boolean;
  loading?: boolean;
  rightIcon?: React.ReactNode;
  leftIcon?: React.ReactNode;
}

const Button: React.FC<ButtonProps & React.ButtonHTMLAttributes<HTMLButtonElement>> = ({ 
  children, 
  onClick, 
  variant = 'primary', 
  size = 'md', 
  disabled = false,
  type = 'button',
  className = '',
  fullWidth = false,
  loading = false,
  rightIcon,
  leftIcon,
  ...props
}) => {
  const variants = {
    primary: 'bg-[#814ac8] text-white hover:bg-[#9d5dd4] active:bg-[#6b3fa5] focus:ring-[#814ac8]',
    secondary: 'bg-[#0d0d0d] text-white hover:bg-[#1a1a1a] active:bg-[#000000] focus:ring-[#0d0d0d]',
    outline: 'border border-[#ffffff19] text-white bg-transparent hover:bg-[#ffffff0c] active:bg-[#ffffff08] focus:ring-[#ffffff19]',
    ghost: 'text-white bg-transparent hover:bg-[#ffffff0c] active:bg-[#ffffff08] focus:ring-[#ffffff19]',
    danger: 'bg-red-600 text-white hover:bg-red-700 active:bg-red-800 focus:ring-red-500'
  };

  // Mobile-first responsive sizes
  const sizes = {
    xs: 'px-2 py-1 text-xs sm:px-2.5 sm:py-1.5 sm:text-xs',
    sm: 'px-2.5 py-1.5 text-xs sm:px-3 sm:py-2 sm:text-sm md:text-sm',
    md: 'px-[10px] py-[10px] text-[15px] sm:px-[26px] sm:py-[10px] sm:text-[15px] md:text-[15px]',
    lg: 'px-4 py-2.5 text-base sm:px-5 sm:py-3 sm:text-lg md:text-lg lg:text-xl',
    xl: 'px-5 py-3 text-lg sm:px-6 sm:py-4 sm:text-xl md:text-xl lg:text-2xl'
  };

  // Loading spinner component
  const LoadingSpinner = () => (
    <svg 
      className="animate-spin h-4 w-4 sm:h-5 sm:w-5 mr-2 sm:mr-3" 
      xmlns="http://www.w3.org/2000/svg" 
      fill="none" 
      viewBox="0 0 24 24"
    >
      <circle 
        className="opacity-25" 
        cx="12" 
        cy="12" 
        r="10" 
        stroke="currentColor" 
        strokeWidth="4"
      />
      <path 
        className="opacity-75" 
        fill="currentColor" 
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  );

  return (
    <button
      type={type}
      onClick={disabled || loading ? undefined : onClick}
      disabled={disabled || loading}
      className={`
        rounded-[6px]
        transition-all 
        duration-200 
        ease-in-out
        focus:outline-none 
        focus:ring-2
        focus:ring-opacity-50
        ${variants[variant]} 
        ${sizes[size]} 
        ${fullWidth ? 'w-full' : 'w-auto'}
        ${disabled || loading ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer hover:scale-105 active:scale-95'} 
        font-medium
        font-figtree
        inline-flex
        items-center
        justify-center
        gap-[4px]
        min-h-[44px] sm:min-h-[48px]
        touch-manipulation
        shadow-[0px_30px_30px_#0000000c]
        border border-[#ffffff19]
        ${className}
      `.trim().replace(/\s+/g, ' ')}
      aria-disabled={disabled || loading}
      aria-busy={loading}
      {...props}
    >
      {loading && <LoadingSpinner />}
      {leftIcon && !loading && leftIcon}
      <span className={`${loading ? 'opacity-75' : ''}`}>{children}</span>
      {rightIcon && !loading && rightIcon}
    </button>
  );
};

export default Button;
