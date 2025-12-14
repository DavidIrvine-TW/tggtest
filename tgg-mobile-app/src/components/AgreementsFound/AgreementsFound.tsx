'use client';

import { useState } from 'react';
import Image from 'next/image';
import './AgreementsFound.css';
import { ArrowDown } from '../icons';

interface Agreement {
  id: string;
  regNumber: string;
  lenderName: string;
  dateOfAgreement: string;
  carImage?: string;
  carName?: string;
  claimValue?: number;
  selected: boolean;
}

interface AgreementsFoundProps {
  agreements: Agreement[];
  onToggleAgreement?: (id: string) => void;
  className?: string;
}

export default function AgreementsFound({
  agreements,
  onToggleAgreement,
  className = '',
}: AgreementsFoundProps) {
  const [isOpen, setIsOpen] = useState(true);

  const agreementCount = agreements.length;

  return (
    <div className={`agreements-found ${className}`}>
      {/* Header */}
      <button
        type="button"
        className="agreements-found-header"
        onClick={() => setIsOpen(!isOpen)}
      >
        <span className="agreements-found-title">
          <span className="agreements-found-count">{agreementCount}</span> Agreements Found
        </span>
        <ArrowDown
          className={`agreements-found-arrow ${isOpen ? 'agreements-found-arrow-open' : ''}`}
        />
      </button>

      {/* Content */}
      {isOpen && (
        <div className="agreements-found-content">
          {agreements.map((agreement) => (
            <div key={agreement.id} className="agreement-card">
              {/* Dark header with logo and reg plate */}
              <div className="agreement-card-header">
                <Image src="/logo-icon.svg" alt="" width={15} height={16} />
                <div className="agreement-card-reg">
                  {agreement.regNumber}
                </div>
              </div>
              {/* Grey content with lender info and car image */}
              <div className="agreement-card-content">
                <div className="agreement-card-info">
                  <span className="agreement-card-lender">{agreement.lenderName}</span>
                  <span className="agreement-card-date">
                    Date of agreement: <strong>{agreement.dateOfAgreement}</strong>
                  </span>
                </div>
                {agreement.carImage && (
                  <Image
                    src={agreement.carImage}
                    alt={agreement.carName || ''}
                    width={71}
                    height={41}
                    className="agreement-card-image"
                  />
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
