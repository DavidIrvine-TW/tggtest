'use client';

import './Q5Results.css';
import { useState, useRef } from 'react';
import Image from 'next/image';
import { useAppSelector, useAppDispatch } from '../../../hooks';
import { setRating, addAgreement } from '../../../store/formSlice';
import {
  Header,
  TopBanner,
  Footer,
  Line,
  CTA,
  AgreementsFound,
  RegCheck,
  Stars,
  PlayIcon,
  PictureIcon,
  CheckCircleIcon,
} from '../../../components';

export default function Q5Results() {
  const dispatch = useAppDispatch();
  const personal = useAppSelector((state) => state.form.personal);
  const agreements = useAppSelector((state) => state.form.agreements);
  const rating = useAppSelector((state) => state.form.rating);
  const [hasUploadedId, setHasUploadedId] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleUploadClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      // File selected - in real app would upload to server
      console.log('File selected:', file.name);
      setHasUploadedId(true);
    }
  };

  // Calculate potential claim value
  const claimPerVehicle = 5318.25;
  const totalClaimValue = agreements.length * claimPerVehicle;

  const handleRegSearch = (regNumber: string) => {
    // In real app, this would search for agreement
    console.log('Searching for:', regNumber);
    // Mock adding a new agreement
    dispatch(
      addAgreement({
        id: `new-${Date.now()}`,
        regNumber,
        lenderName: 'Unknown Lender',
        dateOfAgreement: 'TBC',
        selected: true,
      })
    );
  };

  const handleRatingChange = (newRating: number) => {
    dispatch(setRating(newRating));
  };

  const handleSubmit = () => {
    // Final submission logic
    console.log('Final submission');
  };

  return (
    <div className="q5-page">
      {/* Header Section - Different for results page */}
      <div className="q5-header">
        <Header />
        <TopBanner text="You've now joined the 1 Million+ drivers helped so far" />
      </div>

      {/* Main Content */}
      <div className="q5-main">
        {/* Success Section */}
        <div className="q5-success-section">
          <div className="q5-success-header">
            <div className="q5-success-title-row">
              <h2 className="q5-success-title">
                Congratulations {personal.firstName || 'User'} your claim is now submitted.
              </h2>
              <span className="q5-success-emoji">🎉</span>
            </div>
            <p className="q5-success-label">Your potential claim value is</p>
            <p className="q5-success-value">
              £{totalClaimValue.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}*
            </p>
          </div>

          {/* Agreements Found Accordion */}
          <AgreementsFound agreements={agreements} />

          {/* Reg Check */}
          <RegCheck onSearch={handleRegSearch} />
        </div>

        <Line />

        {/* Next Steps Section */}
        <div className="q5-next-steps">
          <div className="q5-next-steps-header">
            <h2 className="q5-next-steps-title">Next steps</h2>
            <Image
              src="/CourmacsLogo.svg"
              alt="Courmacs Legal"
              width={84}
              height={35}
              className="q5-courmacs-logo"
            />
          </div>
          <p className="q5-next-steps-text">
            Keep an eye out for an email in your inbox as we will shortly be sending you a copy of
            your legal documents. Don&apos;t forget to check your junk or spam folder. It has important
            information we need you to review as soon as possible!
          </p>
          <p className="q5-next-steps-video-hint">
            Watch this short video, on what the next steps of your journey with Courmacs Legal are.
          </p>

          {/* Video Placeholder */}
          <div className="q5-video">
            <div className="q5-video-overlay">
              <PlayIcon className="q5-video-play" />
            </div>
            <div className="q5-video-badge">
              <div className="q5-video-badge-inner">
                Courmacs
              </div>
            </div>
            <div className="q5-video-content">
              <span className="q5-video-label">
                Next steps
              </span>
              <p className="q5-video-title">
                what happens now<br />i have made a claim?
              </p>
            </div>
          </div>

          {/* Help Close Ones */}
          <div className="q5-help-section">
            <h2 className="q5-help-title">Help Your Close Ones Claim!</h2>
            <p className="q5-help-text">
              Your friends and family may have financed a vehicle before 2021.
            </p>
            <button className="q5-whatsapp-btn">
              <Image
                src="/WhatsappLogo.svg"
                alt=""
                width={28}
                height={29}
                className="q5-whatsapp-icon"
              />
              <span>Share on WhatsApp</span>
            </button>
          </div>
        </div>

        <Line />

        {/* Review Section */}
        <div className="q5-review-section">
          <div className="q5-review-header">
            <h2 className="q5-review-title">How quick and easy was our website?</h2>
            <p className="q5-review-text">
              Leave us a review to help others find out how much they could potentially be owed.
            </p>
          </div>
          <div className="q5-review-box">
            <p className="q5-review-prompt">Select a star to leave a review</p>
            <Stars rating={rating} onChange={handleRatingChange} />
          </div>
        </div>

        <Line />

        {/* Speed Things Up Section */}
        <div className="q5-speed-section">
          <div className="q5-speed-header">
            <div className="q5-speed-content">
              <h2 className="q5-speed-title">Speed Things Up!</h2>
              <p className="q5-speed-text">
                Speed up your claim by uploading your driving licence (or passport).
              </p>
            </div>
            <Image src="/id.svg" alt="" width={76} height={61} className="q5-speed-icon" />
          </div>

          <div className="q5-speed-actions">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              style={{ display: 'none' }}
            />
            <button className="q5-upload-btn" onClick={handleUploadClick}>
              <PictureIcon className="q5-upload-icon" />
              <span>{hasUploadedId ? 'File Uploaded ✓' : 'Click to Upload'}</span>
            </button>
            <CTA
              text="Submit >"
              state={hasUploadedId ? 'active' : 'disabled'}
              animation="off"
              onClick={handleSubmit}
            />
          </div>

          {/* Checkmarks */}
          <div className="q5-checkmarks">
            <div className="q5-checkmark-item">
              <CheckCircleIcon className="q5-checkmark-icon" />
              <p className="q5-checkmark-text">
                95% chance their car finance included lender commission.
              </p>
            </div>
            <div className="q5-checkmark-item">
              <CheckCircleIcon className="q5-checkmark-icon" />
              <p className="q5-checkmark-text">
                The average claim value is £5,318.25 per vehicle.
              </p>
            </div>
          </div>

          {/* Legal Obligations */}
          <div className="q5-legal-section">
            <h2 className="q5-legal-title">Legal Obligations</h2>
            <ul className="q5-legal-list">
              <li className="q5-legal-item">
                By submitting your details, you have entered a legal claims process. It is important
                to review the confirmation email for more information about what to expect and the
                next steps in this process.
              </li>
              <li>
                Your Claim Value<br />
                The average claim value is £5,318.25, with some clients receiving up to £10,446.46.
                However, please note that claim amounts depend on individual circumstances. The
                values mentioned are based on successful past claims.
              </li>
            </ul>
          </div>
        </div>

        <Line />

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
