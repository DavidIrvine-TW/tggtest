'use client';

import './Trust.css';
import Image from 'next/image';
import Line from '../Line/Line';

interface TrustProps {
  variant?: 'extended' | 'short' | 'no-line';
}

export default function Trust({ variant = 'extended' }: TrustProps) {
  return (
    <div className="trust-section">
      {/* Top Section - Trustpilot & SSL */}
      <div className="trust-top">
        <div className="trust-badges">
          {/* Trustpilot */}
          <Image src="/Trustpilot_black.svg" alt="Trustpilot" width={94} height={32} className="trust-trustpilot" />
          {/* SSL Badge */}
          <Image src="/SecureSSL_black.svg" alt="SSL Secure" width={75} height={21} className="trust-ssl" />
        </div>

        {/* Average Claim Value */}
        <p className="trust-claim-value">
          Average claim value:<br />
          <span className="trust-claim-amount">£5,318.25*</span> per vehicle
        </p>
      </div>

      {variant !== 'no-line' && <Line />}

      {/* Checks Section - Only show in extended variant */}
      {variant === 'extended' && (
        <div className="trust-checks">
          <div className="trust-check-item">
            <Image src="/vector.svg" alt="" width={16} height={15} className="trust-check-icon" />
            <p className="trust-check-text">
              Check in under <span className="trust-check-bold">60 seconds</span>
            </p>
          </div>
          <div className="trust-check-item">
            <Image src="/vector.svg" alt="" width={16} height={15} className="trust-check-icon" />
            <p className="trust-check-text">
              <span className="trust-check-bold">Free</span> agreement finder
            </p>
          </div>
          <div className="trust-check-item">
            <Image src="/vector.svg" alt="" width={16} height={15} className="trust-check-icon" />
            <p className="trust-check-text">
              <span className="trust-check-bold">1 Million+</span> drivers signed up
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
