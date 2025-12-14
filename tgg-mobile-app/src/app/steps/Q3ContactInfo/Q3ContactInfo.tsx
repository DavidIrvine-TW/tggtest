'use client';

import './Q3ContactInfo.css';
import Image from 'next/image';
import { useAppSelector, useAppDispatch } from '../../../hooks';
import { setStep, setMobile, setEmail, setAgreements, setError } from '../../../store/formSlice';
import { StepLayout, CTA, Line } from '../../../components';

export default function Q3ContactInfo() {
  const dispatch = useAppDispatch();
  const contact = useAppSelector((state) => state.form.contact);
  const errors = useAppSelector((state) => state.form.errors);

  const validateMobile = (value: string): string | null => {
    if (!value) return 'Mobile number is required';
    if (!value.startsWith('07')) return 'Must start with 07';
    if (value.length < 11) return 'Must be 11 digits';
    return null;
  };

  const validateEmail = (value: string): string | null => {
    if (!value) return 'Email address is required';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return 'Invalid email format';
    return null;
  };

  const handleMobileChange = (value: string) => {
    const numericValue = value.replace(/\D/g, '');
    dispatch(setMobile(numericValue));
  };

  const handleMobileBlur = () => {
    const error = validateMobile(contact.mobile);
    dispatch(setError({ field: 'mobile', error }));
  };

  const handleEmailChange = (value: string) => {
    dispatch(setEmail(value));
  };

  const handleEmailBlur = () => {
    const error = validateEmail(contact.email);
    dispatch(setError({ field: 'email', error }));
  };

  const handleFindAgreements = () => {
    // Validate all fields before submission
    const mobileError = validateMobile(contact.mobile);
    const emailError = validateEmail(contact.email);

    dispatch(setError({ field: 'mobile', error: mobileError }));
    dispatch(setError({ field: 'email', error: emailError }));

    if (mobileError || emailError) return;

    const mockAgreements = [
      {
        id: '1',
        regNumber: 'SG65 YBA',
        lenderName: 'Black Horse Finance',
        dateOfAgreement: '2011',
        carImage: '/images/car-mercedes.png',
        carName: 'Mercedes C-Class',
        claimValue: 5318.25,
        selected: true,
      },
      {
        id: '2',
        regNumber: 'KY70 LMO',
        lenderName: 'Santander Finance',
        dateOfAgreement: '2020',
        carImage: '/images/car-bmw-m3.png',
        carName: 'BMW M3 Competition',
        claimValue: 5318.25,
        selected: true,
      },
      {
        id: '3',
        regNumber: 'FF72 ZLA',
        lenderName: 'Audi Finance',
        dateOfAgreement: '2021',
        carImage: '/images/car-audi-etron-1.png',
        carName: 'Audi e-tron',
        claimValue: 5318.25,
        selected: true,
      },
    ];

    dispatch(setAgreements(mockAgreements));
    dispatch(setStep('q4'));
  };

  const isValidEmail = !validateEmail(contact.email);
  const isValidMobile = !validateMobile(contact.mobile);
  const isFormComplete = isValidEmail && isValidMobile;

  return (
    <StepLayout
      bannerText="32.62 million drivers at risk of losing out on compensation"
      trustVariant="short"
    >
      {/* Title Section - 2 column layout */}
      <div className="q3-title-section">
        <div className="q3-title-content">
          <h2 className="q3-title">Enter Mobile Number and Email Address</h2>
          <p className="q3-subtitle">
            We will use these details to cross reference any car finance agreements you&apos;ve had.
          </p>
        </div>
        <Image src="/emailPhone.svg" alt="Email and Phone" width={78} height={41} className="q3-title-icon" />
      </div>

      <Line />

      {/* Mobile Number Section */}
      <div className="q3-input-section">
        <h3 className="q3-input-label">Your Mobile Number</h3>
        <p className="q3-input-hint">For example: 07123456789</p>
        <div className="q3-input-wrapper">
          <input
            type="tel"
            className={`q3-input ${errors.mobile ? 'q3-input-error' : ''}`}
            placeholder="Enter Mobile Number"
            value={contact.mobile}
            onChange={(e) => handleMobileChange(e.target.value)}
            onBlur={handleMobileBlur}
            maxLength={11}
          />
          <Image src="/SecureSSL_black.svg" alt="SSL Secure" width={75} height={21} className="q3-input-ssl" />
        </div>
        {errors.mobile && <p className="q3-error-message">{errors.mobile}</p>}
      </div>

      {/* Email Section */}
      <div className="q3-input-section">
        <h3 className="q3-input-label">Your Email Address</h3>
        <p className="q3-input-hint">For example: John@example.co.uk</p>
        <div className="q3-input-wrapper">
          <input
            type="email"
            className={`q3-input ${errors.email ? 'q3-input-error' : ''}`}
            placeholder="Enter Email Address"
            value={contact.email}
            onChange={(e) => handleEmailChange(e.target.value)}
            onBlur={handleEmailBlur}
          />
          <Image src="/SecureSSL_black.svg" alt="SSL Secure" width={75} height={21} className="q3-input-ssl" />
        </div>
        {errors.email && <p className="q3-error-message">{errors.email}</p>}
      </div>

      {/* Find My Agreements Button */}
      <CTA
        text="Find My Agreements"
        state={isFormComplete ? 'active' : 'disabled'}
        animation="big"
        onClick={handleFindAgreements}
      />

      {/* Legal Disclaimer */}
      <div className="q3-disclaimer">
        <p>
          By clicking &apos;Find My Agreements&apos;, you consent to us performing a soft credit check to
          identify any car finance agreements associated with your details. This will not affect your
          credit score.
        </p>
        <p className="q3-disclaimer-powered">
          Powered by Valid8 IP Ltd
        </p>
      </div>
    </StepLayout>
  );
}
