import React from 'react';
import cn from 'classnames';
import type { LucideIcon } from 'lucide-react';

import type { ButtonVariant, ButtonSize } from '../model/types';
import './button.css';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  icon?: LucideIcon;
  iconPosition?: 'left' | 'right';
  isIconOnly?: boolean;
  children?: React.ReactNode;
}

export function Button({
  variant = 'primary',
  size = 'medium',
  icon: Icon,
  iconPosition = 'left',
  isIconOnly = false,
  children,
  className,
  disabled,
  ...props
}: ButtonProps) {
  const classes = cn(
    'btn',
    `btn--${variant}`,
    `btn--${size}`,
    {
      'btn--icon-only': isIconOnly,
      'btn--disabled': disabled,
    },
    className
  );

  return (
    <button
      className={classes}
      disabled={disabled}
      {...props}
    >
      {Icon && iconPosition === 'left' && (
        <Icon className="btn__icon btn__icon--left" size={size === 'small' ? 16 : 20} />
      )}
      {!isIconOnly && children}
      {Icon && iconPosition === 'right' && (
        <Icon className="btn__icon btn__icon--right" size={size === 'small' ? 16 : 20} />
      )}
    </button>
  );
}