import React from 'react';
import { Link } from 'react-router-dom';

export interface BreadcrumbItem {
  label: string;
  href?: string;
}

export interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
}

export default function Breadcrumb({ items, className = '' }: BreadcrumbProps) {
  return (
    <nav className={`breadcrumb ${className}`} aria-label="Breadcrumb">
      {items.map((item, index) => (
        <React.Fragment key={index}>
          {index > 0 && <span className="breadcrumb-separator">/</span>}
          {item.href ? (
            <Link to={item.href} className="breadcrumb-item hover:text-red-400">
              {item.label}
            </Link>
          ) : (
            <span className="breadcrumb-item text-white">{item.label}</span>
          )}
        </React.Fragment>
      ))}
    </nav>
  );
}
