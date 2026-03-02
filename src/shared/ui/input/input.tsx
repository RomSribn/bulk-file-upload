import React, { useMemo } from 'react';
import cn from 'classnames';
import type { LucideIcon } from 'lucide-react';

import { generateId } from '@/shared/lib';

import './input.css';

export type InputSize = 'small' | 'medium' | 'large';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  inputSize?: InputSize;
  leadingIcon?: LucideIcon;
  optional?: boolean;
}

export function Input({
  label,
  error,
  hint,
  inputSize = 'medium',
  leadingIcon: LeadingIcon,
  optional = false,
  className,
  id,
  ...props
}: InputProps) {
  const inputId = useMemo(() => id || generateId('input'), [id]);
  
  const inputClasses = cn(
    'input',
    `input--${inputSize}`,
    {
      'input--error': error,
      'input--with-icon': LeadingIcon,
    },
    className
  );

  return (
    <div className="input-wrapper">
      {label && (
        <label htmlFor={inputId} className="input__label">
          <span className="input__label-text">{label}</span>
          {optional && <span className="input__label-optional">(Optional)</span>}
        </label>
      )}
      
      <div className="input__container">
        {LeadingIcon && (
          <div className="input__icon input__icon--leading">
            <LeadingIcon size={20} />
          </div>
        )}
        
        <input
          id={inputId}
          className={inputClasses}
          {...props}
        />
      </div>
      
      {error && (
        <div className="input__error">{error}</div>
      )}
      
      {hint && !error && (
        <div className="input__hint">{hint}</div>
      )}
    </div>
  );
}