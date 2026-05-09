import React from 'react';

export interface SectionProps {
  title?: string;
  subtitle?: string;
  children: React.ReactNode;
  variant?: 'hero' | 'normal' | 'dark';
  showDivider?: boolean;
  className?: string;
}

export default function Section({
  title,
  subtitle,
  children,
  variant = 'normal',
  showDivider = false,
  className = '',
}: SectionProps) {
  const isHero = variant === 'hero';
  const isDark = variant === 'dark';

  return (
    <section
      className={`${isDark ? 'section-bg-dark py-16 sm:py-24' : 'py-12 sm:py-16'} ${className}`}
    >
      <div className="container-max-width container-padding">
        {isHero && (
          <div className="hero-section">
            <div className="hero-content text-center">
              {title && <h1 className="hero-title">{title}</h1>}
              {subtitle && <p className="hero-subtitle">{subtitle}</p>}
            </div>
          </div>
        )}

        {!isHero && (title || subtitle) && (
          <div className="text-center mb-12">
            {title && (
              <h2 className="text-3xl sm:text-4xl font-bold text-white font-display mb-2">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-lg text-surface-300 max-w-2xl mx-auto">{subtitle}</p>
            )}
          </div>
        )}

        {showDivider && <div className="divider-neon" />}

        <div className={isHero ? 'mt-12' : ''}>{children}</div>
      </div>
    </section>
  );
}
