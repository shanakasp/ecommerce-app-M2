import React from 'react';

export interface StatItemProps {
  value: string | number;
  label: string;
  icon?: React.ReactNode;
}

export default function StatItem({ value, label, icon }: StatItemProps) {
  return (
    <div className="stat-item">
      {icon && <div className="text-2xl mb-2">{icon}</div>}
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}
