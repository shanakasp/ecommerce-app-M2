import React from 'react';

export interface NeonCardProps {
  title?: string;
  children: React.ReactNode;
  variant?: 'neon' | 'glass' | 'gradient-border';
  className?: string;
  onClick?: () => void;
}

export default function NeonCard({
  title,
  children,
  variant = 'neon',
  className = '',
  onClick,
}: NeonCardProps) {
  const getVariantClasses = () => {
    switch (variant) {
      case 'glass':
        return 'card-glass-effect';
      case 'gradient-border':
        return 'card-gradient-border';
      default:
        return 'card-neon';
    }
  };

  if (variant === 'gradient-border') {
    return (
      <div className={`${getVariantClasses()} ${className}`} onClick={onClick}>
        <div className="card-gradient-border-inner">
          {title && <h3 className="text-lg font-bold text-white mb-4">{title}</h3>}
          {children}
        </div>
      </div>
    );
  }

  return (
    <div className={`${getVariantClasses()} p-6 ${className}`} onClick={onClick}>
      {title && <h3 className="text-lg font-bold text-white mb-4">{title}</h3>}
      {children}
    </div>
  );
}
