import React from 'react';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: 'red' | 'blue' | 'animated';
  className?: string;
}

export default function Badge({ children, variant = 'red', className = '' }: BadgeProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'blue':
        return 'tag-blue';
      case 'animated':
        return 'badge-animated';
      default:
        return 'tag';
    }
  };

  return (
    <span className={`${getVariantClasses()} ${className}`}>
      {children}
    </span>
  );
}
