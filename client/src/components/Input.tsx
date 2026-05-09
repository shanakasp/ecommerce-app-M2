import React from 'react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  variant?: 'neon' | 'glass';
  icon?: React.ReactNode;
  helperText?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      error,
      variant = 'neon',
      icon,
      helperText,
      className = '',
      ...props
    },
    ref
  ) => {
    const variantClass = variant === 'glass' ? 'input-glass' : 'input-neon';

    return (
      <div className="w-full">
        {label && (
          <label className="block text-sm font-medium text-surface-200 mb-2">
            {label}
            {props.required && <span className="text-red-400 ml-1">*</span>}
          </label>
        )}
        <div className="relative">
          {icon && (
            <div className="absolute left-3 top-1/2 -translate-y-1/2 text-surface-400">
              {icon}
            </div>
          )}
          <input
            ref={ref}
            className={`${variantClass} ${icon ? 'pl-10' : ''} ${
              error ? 'border-red-500' : ''
            } ${className}`}
            {...props}
          />
        </div>
        {error && <p className="mt-2 text-sm text-red-400">{error}</p>}
        {helperText && !error && (
          <p className="mt-2 text-sm text-surface-400">{helperText}</p>
        )}
      </div>
    );
  }
);

Input.displayName = 'Input';

export default Input;
