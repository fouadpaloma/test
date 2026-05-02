import { ReactNode } from 'react';

interface SectionContainerProps {
  children: ReactNode;
  variant?: 'light' | 'dark';
}

export function SectionContainer({ children, variant = 'light' }: SectionContainerProps) {
  const base = 'py-16 px-6 sm:px-8 lg:px-10';
  const theme =
    variant === 'dark'
      ? 'bg-brand-950 text-brand-100'
      : 'bg-slate-50 text-slate-950';
  return <section className={`${base} ${theme}`}>{children}</section>;
}