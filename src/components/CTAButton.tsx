'use client';

import Link from 'next/link';
import { ReactNode } from 'react';

interface CTAButtonProps {
  children: ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: 'primary' | 'secondary';
  className?: string;
  icon?: ReactNode;
}

export default function CTAButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className = '',
  icon
}: CTAButtonProps) {
  const baseClass = variant === 'primary' ? 'cta-button' : 'cta-button-secondary';

  const content = (
    <>
      {icon && <span className="mr-2">{icon}</span>}
      {children}
      {variant === 'primary' && (
        <svg className="ml-2 w-4 h-4 inline-block" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
        </svg>
      )}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={`${baseClass} inline-flex items-center ${className}`}>
        {content}
      </Link>
    );
  }

  return (
    <button onClick={onClick} className={`${baseClass} inline-flex items-center ${className}`}>
      {content}
    </button>
  );
}
