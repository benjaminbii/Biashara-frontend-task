import type { ReactNode } from 'react';
import { cn } from '../../utils/cn';

/**
 * Shared page-width wrapper. The styling lives in index.css (.container-page);
 * this component only adds an optional extra className (e.g. flex layout).
 */
export function Container({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn('container-page', className)}>{children}</div>;
}
