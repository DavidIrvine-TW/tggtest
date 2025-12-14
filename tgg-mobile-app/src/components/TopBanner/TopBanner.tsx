'use client';

import './TopBanner.css';
import { PersonIcon } from '../icons';

interface TopBannerProps {
  text?: string;
}

const defaultText = "1,000,000+ drivers helped so far";

export default function TopBanner({ text = defaultText }: TopBannerProps) {
  return (
    <div className="top-banner">
      <div className="top-banner-content">
        <PersonIcon className="top-banner-icon" />
        <p className="top-banner-text">{text}</p>
      </div>
      <div className="top-banner-line" />
    </div>
  );
}
