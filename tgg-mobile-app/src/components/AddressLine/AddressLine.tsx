'use client';

import { forwardRef } from 'react';
import './AddressLine.css';

export type AddressLineState = 'inactive' | 'active' | 'error';

interface AddressLineProps {
  placeholder?: string;
  value?: string;
  state?: AddressLineState;
  onChange?: (value: string) => void;
  onFocus?: () => void;
  onBlur?: () => void;
  error?: boolean;
  className?: string;
}

const AddressLine = forwardRef<HTMLInputElement, AddressLineProps>(
  (
    {
      placeholder = 'Enter text',
      value = '',
      state = 'inactive',
      onChange,
      onFocus,
      onBlur,
      error = false,
      className = '',
    },
    ref
  ) => {
    const stateClasses = {
      inactive: '',
      active: 'address-line-input-active',
      error: 'address-line-input-error',
    };

    // error prop overrides state
    const effectiveState = error ? 'error' : state;

    return (
      <input
        ref={ref}
        type="text"
        className={`address-line-input ${stateClasses[effectiveState]} ${className}`}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        onFocus={onFocus}
        onBlur={onBlur}
      />
    );
  }
);

AddressLine.displayName = 'AddressLine';

export default AddressLine;
