'use client';

import './Header.css';
import Image from 'next/image';
import { useAppDispatch } from '../../hooks';
import { resetForm } from '../../store/formSlice';

export default function Header() {
  const dispatch = useAppDispatch();

  const handleLogoClick = () => {
    dispatch(resetForm());
  };

  return (
    <header className="header">
      <button type="button" onClick={handleLogoClick} className="header-logo-button">
        <Image src="/logo.svg" alt="PCP Pal" width={116} height={30} className="header-logo" />
      </button>
      <div className="header-badges">
        {/* Trustpilot */}
        <Image src="/trustpilot.svg" alt="Trustpilot" width={68} height={23} className="header-trustpilot" />
        {/* SSL Badge */}
        <Image src="/SecureSSL.svg" alt="SSL Secure" width={75} height={23} className="header-ssl" />
      </div>
    </header>
  );
}
