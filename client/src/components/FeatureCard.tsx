import React from 'react';

export interface FeatureCardProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
  badge?: string;
  onClick?: () => void;
  className?: string;
}

export default function FeatureCard({
  icon,
  title,
  description,
  badge,
  onClick,
  className = '',
}: FeatureCardProps) {
  return (
    <div
      onClick={onClick}
      className={`feature-card ${className}`}
    >
      {badge && (
        <span className="tag mb-3 inline-block">
          {badge}
        </span>
      )}
      {icon && (
        <div className="mb-4 text-3xl text-red-400">
          {icon}
        </div>
      )}
      <h3 className="text-lg font-bold text-white mb-2">
        {title}
      </h3>
      <p className="text-sm text-surface-300">
        {description}
      </p>
    </div>
  );
}
