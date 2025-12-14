'use client';

import './LandingPage.css';
import { useAppDispatch } from '../../../hooks';
import { setStep } from '../../../store/formSlice';
import { Header, TopBanner, CTA, Trust, Footer, FAQ } from '../../../components';

export default function LandingPage() {
  const dispatch = useAppDispatch();

  const handleStartSearch = () => {
    dispatch(setStep('q1'));
  };

  return (
    <div className="landing-page">
      {/* Header */}
      <div className="landing-page-header">
        <Header />
        <TopBanner text="1,000,000+ drivers helped so far" />
      </div>

      {/* Main */}
      <div className="landing-page-main">
        {/* Headline n subheader */}
        <div className="landing-page-headline">
          <h1 className="landing-page-title">
            You could be owed up to £5,318.25* per car finance agreement.
          </h1>
          <p className="landing-page-subtitle">
            Check in under 60 seconds to see if you&apos;re owed compensation.
            Use the free agreement finder to start your claim.
          </p>
        </div>

        {/* CTA n trust section */}
        <div className="landing-page-cta-section">
          <CTA
            text="Start Free Search >"
            state="active"
            animation="big"
            onClick={handleStartSearch}
          />
          <Trust variant="extended" />
        </div>

        {/* Lenders */}
        <div className="landing-page-lenders">
          <p className="landing-page-lenders-text">
            We will locate all of your vehicle finance agreements with all these 73 lenders.
          </p>
          <div className="landing-page-lenders-buttons">
            <button className="landing-page-btn-lenders">
              View Lenders
            </button>
            <button className="landing-page-btn-pcp">
              See More About PCP
            </button>
          </div>

          {/* FAQ */}
          <FAQ />

          {/* CTA */}
          <CTA
            text="Find My Agreements"
            state="active"
            animation="big"
            onClick={handleStartSearch}
          />
        </div>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
