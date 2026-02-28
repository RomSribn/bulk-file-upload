import React from 'react';
import cn from 'classnames';

import './card.css';

interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'bordered';
}

export function Card({ 
  children, 
  variant = 'default',
  className,
  ...props 
}: CardProps) {
  const cardClasses = cn(
    'card',
    `card--${variant}`,
    className
  );

  return (
    <div className={cardClasses} {...props}>
      {children}
    </div>
  );
}