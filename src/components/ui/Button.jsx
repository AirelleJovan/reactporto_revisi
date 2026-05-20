import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

export const Button = React.forwardRef(({
  className,
  variant = 'primary',
  size = 'md',
  children,
  ...props
}, ref) => {
  const baseStyles = 'inline-flex items-center justify-center font-medium rounded-xl transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-brand-accent/30 focus:ring-offset-1 disabled:opacity-50 disabled:pointer-events-none cursor-pointer';
  
  const variants = {
    primary: 'bg-brand-accent text-white hover:shadow-lg hover:shadow-brand-accent/20 border border-transparent',
    secondary: 'bg-brand-card text-brand-text border border-brand-border hover:border-brand-hover-border hover:bg-brand-text/5',
    outline: 'border border-brand-accent text-brand-accent hover:bg-brand-accent/5',
    ghost: 'text-brand-text hover:bg-brand-text/5 border border-transparent',
  };
  
  const sizes = {
    sm: 'h-9 px-4 text-sm gap-1.5',
    md: 'h-11 px-6 text-base gap-2',
    lg: 'h-12 px-8 text-lg rounded-2xl gap-2.5',
  };

  return (
    <motion.button
      ref={ref}
      whileHover={{ y: -2, scale: 1.02 }}
      whileTap={{ scale: 0.97 }}
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </motion.button>
  );
});

Button.displayName = 'Button';
export default Button;
