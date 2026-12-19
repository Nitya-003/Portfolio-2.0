import type { ReactNode } from 'react';

export interface ColumnGroupProps {
  columns?: 2 | 3;
  className?: string;
  children: ReactNode;
}

export function ColumnGroup({
  columns = 2,
  className = '',
  children,
}: ColumnGroupProps) {
  return (
    <div
      className={`newspaper-columns ${columns === 3 ? 'newspaper-columns-3' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

export interface ColumnProps {
  spanAll?: boolean;
  className?: string;
  children: ReactNode;
}

export function Column({
  spanAll = false,
  className = '',
  children,
}: ColumnProps) {
  return (
    <div
      className={`newspaper-column-item ${spanAll ? 'newspaper-column-span' : ''} ${className}`}
    >
      {children}
    </div>
  );
}
