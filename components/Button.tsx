import React from 'react';
import { twMerge } from 'tailwind-merge';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'icon';
  isLoading?: boolean;
}

export const Button: React.FC<ButtonProps> = ({ 
  children, 
  variant = 'primary', 
  className, 
  isLoading, 
  disabled,
  ...props 
}) => {
  const baseStyles = "relative inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none disabled:opacity-50 disabled:cursor-not-allowed";
  
  const variants = {
    primary: "bg-ghost-primary text-white hover:bg-black/80 rounded-full px-8 py-4 text-sm shadow-soft hover:shadow-lg hover:-translate-y-0.5 active:scale-95",
    secondary: "bg-white text-ghost-text hover:bg-gray-50 rounded-full px-8 py-4 text-sm border border-gray-100 shadow-sm active:scale-95",
    outline: "bg-transparent border border-gray-200 text-ghost-text hover:border-black rounded-full px-8 py-4 text-sm",
    ghost: "bg-transparent text-ghost-subtext hover:text-ghost-text hover:bg-gray-100/50 rounded-full px-4 py-2 text-sm",
    icon: "bg-white text-ghost-text p-4 rounded-full shadow-soft hover:shadow-lg border border-gray-50 hover:-translate-y-1 active:scale-90 aspect-square"
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={twMerge(baseStyles, variants[variant], className)}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <span className="flex items-center">
          <svg className="w-4 h-4 animate-spin mr-2" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
          </svg>
          Processing
        </span>
      ) : (
        children
      )}
    </motion.button>
  );
};