'use client';

import './Footer.css';

interface FooterProps {
  className?: string;
}

export default function Footer({ className = '' }: FooterProps) {
  return (
    <footer className={`footer ${className}`}>
      {/* SRA Logo Section */}
      <div className="footer-content">
        {/* SRA Logo Placeholder */}
        <div className="footer-sra-logo">
          SRA Regulated
        </div>

        {/* Legal Text */}
        <div className="footer-legal-text">
          <p>
            PCP Pal is a trading style of Courmacs Legal Limited. Registered in England and Wales,
            Company No. 13185687 Authorised and regulated by the Solicitors Regulation Authority (SRA) –
            SRA Reg No: 819044 Registered with the Information Commissioner&apos;s Office (ICO) – ICO Reg No: ZA886741.
          </p>
          <p>
            The outcome of your claim will depend on the specific circumstances of your case.
            Results may vary, and past performance does not indicate future outcomes.
          </p>
          <p>
            *£5,318.25 is the average claim as of 29/05/2024.<br />
            *£10,446.46 is the most significant claim value as of 29/05/2024.<br />
            *Based on industry research; industry results may vary.
          </p>
          <p>
            <span className="footer-legal-heading">Privacy and Complaints</span>
          </p>
          <p>
            By submitting a claim, you consent to Courmacs Legal Limited processing your data in accordance with our{' '}
            <span className="footer-legal-link">Privacy Policy</span>. For concerns, please review our{' '}
            <span className="footer-legal-link">Complaints Procedure</span>.
          </p>
          <p>
            The agreements identified are subject to verification. This means that while agreements may be
            initially detected, they must go through a verification process to confirm eligibility.
          </p>
        </div>
      </div>

      {/* Policy Links */}
      <div className="footer-policies">
        <a href="/terms" className="footer-policy-link">Terms & Conditions</a>
        <a href="/complaints" className="footer-policy-link">Complaints Procedure</a>
        <a href="/privacy" className="footer-policy-link">Privacy Policy</a>
      </div>
    </footer>
  );
}
