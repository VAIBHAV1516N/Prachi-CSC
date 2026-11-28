import type { ReactNode } from 'react';

interface ShinyTextProps {
  children: ReactNode;
  className?: string;
  variant?: 'light' | 'dark';
}

export function ShinyText({ children, className = '', variant = 'light' }: ShinyTextProps) {
  const gradient =
    variant === 'dark'
      ? 'linear-gradient(110deg, #94a3b8 0%, #f8fafc 45%, #94a3b8 90%)'
      : 'linear-gradient(110deg, #16429b 0%, #d95a15 45%, #16429b 90%)';

  return (
    <span
      className={`inline-block bg-clip-text text-transparent animate-shine ${className}`}
      style={{
        backgroundImage: gradient,
        backgroundSize: '220% 100%',
      }}
    >
      {children}
    </span>
  );
}
