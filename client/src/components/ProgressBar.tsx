import React from 'react';

export interface ProgressBarProps {
  value: number;
  max?: number;
  label?: string;
  showLabel?: boolean;
  className?: string;
}

export default function ProgressBar({
  value,
  max = 100,
  label,
  showLabel = true,
  className = '',
}: ProgressBarProps) {
  const percentage = Math.min((value / max) * 100, 100);

  return (
    <div className={className}>
      {(label || showLabel) && (
        <div className="flex justify-between items-center mb-2">
          {label && <span className="text-sm font-medium text-surface-200">{label}</span>}
          {showLabel && (
            <span className="text-sm text-surface-400">{Math.round(percentage)}%</span>
          )}
        </div>
      )}
      <div className="progress-bar">
        <div
          className="progress-bar-fill"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
}
