'use client';

import './StepLayout.css';
import { Header, TopBanner, Trust, Footer } from '../index';

export type TrustVariant = 'extended' | 'short';

interface StepLayoutProps {
  bannerText: string;
  trustVariant?: TrustVariant;
  showTrust?: boolean;
  showFooter?: boolean;
  children: React.ReactNode;
  className?: string;
}

export default function StepLayout({
  bannerText,
  trustVariant = 'short',
  showTrust = true,
  showFooter = true,
  children,
  className = '',
}: StepLayoutProps) {
  return (
    <div className={`step-layout ${className}`}>
      {/* Header Section */}
      <div className="step-layout-header">
        <Header />
        <TopBanner text={bannerText} />
      </div>

      {/* Main Content */}
      <div className="step-layout-main">
        {children}

        {/* Trust Section */}
        {showTrust && <Trust variant={trustVariant} />}

        {/* Footer */}
        {showFooter && <Footer />}
      </div>
    </div>
  );
}
