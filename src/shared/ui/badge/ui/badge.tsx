import React from 'react';
import cn from 'classnames';

import type { BadgeVariant, BadgeSize } from '../model/types';
import './badge.css';

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: BadgeVariant;
  size?: BadgeSize;
  children: React.ReactNode;
}

export function Badge({
  variant = 'default',
  size = 'medium',
  children,
  className,
  ...props
}: BadgeProps) {
  const badgeClasses = cn(
    'badge',
    `badge--${variant}`,
    `badge--${size}`,
    className
  );

  return (
    <span className={badgeClasses} {...props}>
      {children}
    </span>
  );
}