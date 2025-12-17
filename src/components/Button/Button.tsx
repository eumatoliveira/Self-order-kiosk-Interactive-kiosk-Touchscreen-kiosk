import React from 'react';
import { motion } from 'framer-motion';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  fullWidth?: boolean;
  icon?: React.ReactNode;
  iconPosition?: 'left' | 'right';
  disabled?: boolean;
  className?: string;
  type?: 'button' | 'submit';
}

export const Button: React.FC<ButtonProps> = ({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  icon,
  iconPosition = 'right',
  disabled = false,
  className = '',
  type = 'button',
}) => {
  const baseClasses = 'font-display font-bold rounded-xl transition-all duration-300 transform active:scale-95 flex items-center justify-center gap-2';
  
  const variantClasses = {
    primary: 'bg-primary hover:bg-red-700 text-white shadow-glow',
    secondary: 'bg-secondary hover:bg-yellow-500 text-black shadow-glow-yellow',
    outline: 'bg-surface-light dark:bg-surface-dark border-2 border-gray-200 dark:border-gray-700 hover:border-secondary dark:hover:border-secondary text-text-light dark:text-text-dark',
  };
  
  const sizeClasses = {
    sm: 'py-3 px-6 text-base',
    md: 'py-4 px-8 text-lg',
    lg: 'py-5 px-10 text-xl',
  };
  
  const widthClass = fullWidth ? 'w-full' : '';
  const disabledClass = disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer';
  
  return (
    <motion.button
      type={type}
      onClick={disabled ? undefined : onClick}
      className={`${baseClasses} ${variantClasses[variant]} ${sizeClasses[size]} ${widthClass} ${disabledClass} ${className}`}
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      disabled={disabled}
    >
      {icon && iconPosition === 'left' && <span className="transition-transform group-hover:-translate-x-1">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === 'right' && <span className="transition-transform group-hover:translate-x-1">{icon}</span>}
    </motion.button>
  );
};
