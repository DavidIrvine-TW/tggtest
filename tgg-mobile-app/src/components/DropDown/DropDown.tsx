'use client';

import { useState, useRef, useEffect } from 'react';
import './DropDown.css';
import { ArrowDown } from '../icons';

interface DropDownProps {
  options: { value: string; label: string }[];
  value?: string;
  placeholder?: string;
  onChange?: (value: string) => void;
  width?: number;
  className?: string;
}

export default function DropDown({
  options,
  value = '',
  placeholder = 'Select',
  onChange,
  width = 343,
  className = '',
}: DropDownProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const selectedOption = options.find((opt) => opt.value === value);

  return (
    <div ref={dropdownRef} className={`dropdown ${className}`} style={{ width: `${width}px` }}>
      <button
        type="button"
        className="dropdown-trigger"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className={`dropdown-trigger-text ${!selectedOption ? 'dropdown-trigger-placeholder' : ''}`}>
          {selectedOption?.label || placeholder}
        </span>
        <ArrowDown className={`dropdown-arrow ${isOpen ? 'dropdown-arrow-open' : ''}`} />
      </button>

      {isOpen && (
        <div className="dropdown-menu">
          {options.map((option) => (
            <button
              key={option.value}
              type="button"
              className="dropdown-option"
              onClick={() => {
                onChange?.(option.value);
                setIsOpen(false);
              }}
            >
              {option.label}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
