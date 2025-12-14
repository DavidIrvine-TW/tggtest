'use client';

import './CarSelect.css';
import Image from 'next/image';

export type CarSelectState = 'checked' | 'unchecked';

interface CarSelectProps {
  carName: string;
  lender: string;
  claimValue: string;
  carImage?: string;
  state?: CarSelectState;
  onToggle?: () => void;
  className?: string;
}

export default function CarSelect({
  carName,
  lender,
  claimValue,
  carImage,
  state = 'checked',
  onToggle,
  className = '',
}: CarSelectProps) {
  const isChecked = state === 'checked';

  return (
    <div className={`car-select ${className}`}>
      {/* Checkbox */}
      <button
        type="button"
        className={`car-select-checkbox ${isChecked ? 'car-select-checkbox-checked' : ''}`}
        onClick={onToggle}
      >
        {isChecked && <Image src="/vector.svg" alt="" width={16} height={15} className="car-select-checkbox-icon" />}
      </button>

      {/* Car Image */}
      {carImage && (
        <Image
          src={carImage}
          alt={carName}
          width={60}
          height={40}
          className="car-select-image"
        />
      )}

      {/* Car Info */}
      <div className="car-select-info">
        <p className="car-select-name">{carName}</p>
        <p className="car-select-lender">{lender}</p>
      </div>

      {/* Claim Value */}
      <p className="car-select-value">{claimValue}</p>
    </div>
  );
}
