import React, { useMemo } from 'react';
import cn from 'classnames';
import { ChevronDown } from 'lucide-react';

import { generateId } from '@/shared/lib';

import './select.css';

export type SelectSize = 'small' | 'medium' | 'large';

export interface SelectOption {
  value: string;
  label: string;
}

interface SelectProps extends Omit<React.SelectHTMLAttributes<HTMLSelectElement>, 'size'> {
  label?: string;
  error?: string;
  hint?: string;
  selectSize?: SelectSize;
  options: SelectOption[];
  placeholder?: string;
  optional?: boolean;
}

export function Select({
  label,
  error,
  hint,
  selectSize = 'medium',
  options,
  placeholder = 'Select...',
  optional = false,
  className,
  id,
  value,
  ...props
}: SelectProps) {
  const selectId = useMemo(() => id || generateId('select'), [id]);
  
  const selectClasses = cn(
    'select',
    `select--${selectSize}`,
    {
      'select--error': error,
      'select--placeholder': !value,
    },
    className
  );

  return (
    <div className="select-wrapper">
      {label && (
        <label htmlFor={selectId} className="select__label">
          <span className="select__label-text">{label}</span>
          {optional && <span className="select__label-optional">(Optional)</span>}
        </label>
      )}
      
      <div className="select__container">
        <select
          id={selectId}
          className={selectClasses}
          value={value}
          {...props}
        >
          <option value="" disabled hidden>
            {placeholder}
          </option>
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
        
        <div className="select__icon">
          <ChevronDown size={20} />
        </div>
      </div>
      
      {error && (
        <div className="select__error">{error}</div>
      )}
      
      {hint && !error && (
        <div className="select__hint">{hint}</div>
      )}
    </div>
  );
}