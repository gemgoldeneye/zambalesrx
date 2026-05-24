// Card — surface container.
// `flush` removes default padding; children own padding instead.

import type { HTMLAttributes, ReactNode } from 'react';

export type CardProps = HTMLAttributes<HTMLDivElement> & {
  flush?: boolean;
  children: ReactNode;
};

export function Card({ flush, className, children, ...rest }: CardProps) {
  const cls = `card${flush ? ' card-flush' : ''}${className ? ` ${className}` : ''}`;
  return (
    <div className={cls} {...rest}>
      {children}
    </div>
  );
}
