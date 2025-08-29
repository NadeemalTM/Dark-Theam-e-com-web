import React from 'react';
import { motion } from 'framer-motion';
import clsx from 'clsx';

export function Card({ children, className, hover = true }) {
  return (
    <motion.div
      whileHover={hover ? { y: -2, transition: { duration: 0.2 } } : {}}
      className={clsx(
        'bg-surface-primary rounded-xl border border-neutral-800/50',
        'backdrop-blur-sm shadow-lg',
        hover && 'hover:border-neutral-700/50 transition-colors',
        className
      )}
    >
      {children}
    </motion.div>
  );
}

export function Button({ 
  children, 
  className, 
  variant = 'primary',
  size = 'md',
  loading = false,
  ...props 
}) {
  const variants = {
    primary: 'bg-brand hover:bg-brand-dark text-neutral-900 font-semibold',
    secondary: 'bg-surface-secondary hover:bg-surface-primary text-neutral-200 border border-neutral-800',
    danger: 'bg-red-500 hover:bg-red-600 text-white',
  };

  const sizes = {
    sm: 'px-3 py-1.5 text-sm',
    md: 'px-4 py-2',
    lg: 'px-6 py-3 text-lg',
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={clsx(
        'inline-flex items-center justify-center rounded-md transition',
        variants[variant],
        sizes[size],
        loading && 'opacity-75 cursor-not-allowed',
        className
      )}
      disabled={loading}
      {...props}
    >
      {loading ? (
        <>
          <svg className="animate-spin -ml-1 mr-2 h-4 w-4" fill="none" viewBox="0 0 24 24">
            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          Processing...
        </>
      ) : (
        children
      )}
    </motion.button>
  );
}

export function TextField({
  label,
  error,
  className,
  ...props
}) {
  return (
    <div className={className}>
      {label && (
        <label className="block text-sm font-medium text-neutral-300 mb-1">
          {label}
        </label>
      )}
      <input
        className={clsx(
          'w-full bg-surface-primary rounded-md px-3 py-2',
          'border border-neutral-800 focus:border-brand outline-none transition',
          'placeholder-neutral-500',
          error && 'border-red-500 focus:border-red-500'
        )}
        {...props}
      />
      {error && (
        <p className="mt-1 text-sm text-red-500">{error}</p>
      )}
    </div>
  );
}

export function Badge({ children, variant = 'default', className }) {
  const variants = {
    default: 'bg-surface-secondary text-neutral-300',
    success: 'bg-green-500/10 text-green-500',
    warning: 'bg-yellow-500/10 text-yellow-500',
    error: 'bg-red-500/10 text-red-500',
    brand: 'bg-brand/10 text-brand',
  };

  return (
    <span className={clsx(
      'inline-flex items-center rounded-full px-2 py-1 text-xs font-medium',
      variants[variant],
      className
    )}>
      {children}
    </span>
  );
}

export function Section({ children, className }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className={clsx('my-12', className)}
    >
      {children}
    </motion.section>
  );
}
