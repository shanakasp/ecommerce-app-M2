import React from 'react';

export interface AlertProps {
  type: 'success' | 'error' | 'warning' | 'info';
  title?: string;
  message: string;
  onClose?: () => void;
  className?: string;
}

export default function Alert({
  type,
  title,
  message,
  onClose,
  className = '',
}: AlertProps) {
  const getAlertClass = () => {
    return `alert alert-${type}`;
  };

  return (
    <div className={`${getAlertClass()} ${className}`} role="alert">
      <div className="flex justify-between items-start">
        <div className="flex-1">
          {title && <h4 className="font-semibold mb-1">{title}</h4>}
          <p className="text-sm">{message}</p>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            className="ml-4 text-lg leading-none opacity-70 hover:opacity-100"
          >
            ×
          </button>
        )}
      </div>
    </div>
  );
}
