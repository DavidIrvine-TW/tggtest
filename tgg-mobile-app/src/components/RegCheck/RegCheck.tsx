'use client';

import { useState } from 'react';
import Image from 'next/image';
import './RegCheck.css';
import CTA from '../CTA/CTA';

interface RegCheckProps {
  onSearch?: (reg: string) => void;
  className?: string;
}

export default function RegCheck({ onSearch, className = '' }: RegCheckProps) {
  const [reg, setReg] = useState('');

  const isSearchEnabled = reg.trim().length >= 2;

  const handleSearch = () => {
    if (isSearchEnabled) {
      onSearch?.(reg.toUpperCase());
      setReg('');
    }
  };

  return (
    <div className={`reg-check ${className}`}>
      <h3 className="reg-check-title">Feel like we've missed something?</h3>
      <p className="reg-check-subtitle">
        Use the registration checker below to find other agreements you know you've had.
      </p>

      {/* Grey container with plate input */}
      <div className="reg-check-container">
        <p className="reg-check-label">Enter Vehicle Registration Number</p>

        {/* UK Registration Plate - Full width */}
        <div className="reg-check-plate">
          <div className="reg-check-plate-blue">
            <Image
              src="/eu-stars.png"
              alt=""
              width={27}
              height={31}
              className="reg-check-plate-stars"
            />
            <Image
              src="/gb-text.svg"
              alt="GB"
              width={17}
              height={14}
              className="reg-check-plate-gb"
            />
          </div>
          <div className="reg-check-plate-yellow">
            <input
              type="text"
              className="reg-check-plate-input"
              placeholder="SG65 YBA"
              value={reg}
              onChange={(e) => setReg(e.target.value.toUpperCase())}
              maxLength={8}
            />
          </div>
        </div>
      </div>

      {/* Search Button */}
      <CTA
        text="Search >"
        state={isSearchEnabled ? 'active' : 'disabled'}
        animation="off"
        onClick={handleSearch}
      />
    </div>
  );
}
