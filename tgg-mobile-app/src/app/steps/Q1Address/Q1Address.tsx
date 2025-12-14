'use client';

import './Q1Address.css';
import { useAppSelector, useAppDispatch } from '../../../hooks';
import { setStep, setPostcode, setAddressField, setError } from '../../../store/formSlice';
import { StepLayout, CTA, PostCodeSearch, HouseIcon } from '../../../components';

export default function Q1Address() {
  const dispatch = useAppDispatch();
  const currentStep = useAppSelector((state) => state.form.currentStep);
  const address = useAppSelector((state) => state.form.address);
  const errors = useAppSelector((state) => state.form.errors);

  const validatePostcode = (value: string): string | null => {
    if (!value.trim()) return 'Postcode is required';
    // Basic UK postcode regex
    if (!/^[A-Z]{1,2}\d[A-Z\d]?\s*\d[A-Z]{2}$/i.test(value.trim())) {
      return 'Invalid UK postcode';
    }
    return null;
  };

  const validateAddressLine1 = (value: string): string | null => {
    if (!value.trim()) return 'Address line 1 is required';
    return null;
  };

  const validateTownCity = (value: string): string | null => {
    if (!value.trim()) return 'Town/City is required';
    return null;
  };

  const handlePostcodeChange = (value: string) => {
    dispatch(setPostcode(value));
  };

  const handleSearch = () => {
    const error = validatePostcode(address.postcode);
    dispatch(setError({ field: 'postcode', error }));
    if (error) return;

    dispatch(setStep('q1.2'));
  };

  const handleAddressChange = (field: string, value: string) => {
    dispatch(setAddressField({ field: field as 'addressLine1' | 'addressLine2' | 'townCity' | 'county', value }));
  };

  const handleAddressBlur = (field: string, value: string) => {
    if (field === 'addressLine1') {
      dispatch(setError({ field: 'addressLine1', error: validateAddressLine1(value) }));
    } else if (field === 'townCity') {
      dispatch(setError({ field: 'townCity', error: validateTownCity(value) }));
    }
  };

  const handleNext = () => {
    const addressError = validateAddressLine1(address.addressLine1);
    const townError = validateTownCity(address.townCity);

    dispatch(setError({ field: 'addressLine1', error: addressError }));
    dispatch(setError({ field: 'townCity', error: townError }));

    if (addressError || townError) return;

    dispatch(setStep('q2'));
  };

  const isAddressComplete =
    address.addressLine1.trim() !== '' && address.townCity.trim() !== '';

  const renderForm = () => {
    if (currentStep === 'q1' || currentStep === 'q1.1') {
      return (
        <div className="q1-postcode-section">
          <PostCodeSearch
            variant="default"
            postcode={address.postcode}
            onPostcodeChange={handlePostcodeChange}
            onSearch={handleSearch}
            error={!!errors.postcode}
          />
          {errors.postcode && <p className="q1-error-message">{errors.postcode}</p>}
        </div>
      );
    } else {
      return (
        <div className="q1-form-section">
          <PostCodeSearch
            variant="expanded"
            postcode={address.postcode}
            onPostcodeChange={handlePostcodeChange}
            addressData={{
              addressLine1: address.addressLine1,
              addressLine2: address.addressLine2,
              townCity: address.townCity,
              county: address.county,
            }}
            onAddressChange={handleAddressChange}
            onAddressBlur={handleAddressBlur}
            errors={{
              addressLine1: errors.addressLine1,
              townCity: errors.townCity,
            }}
          />
          <CTA
            text="Next >"
            state={isAddressComplete ? 'active' : 'disabled'}
            animation="off"
            onClick={handleNext}
          />
        </div>
      );
    }
  };

  return (
    <StepLayout
      bannerText="22.43 million households in UK could be affected"
      trustVariant="short"
    >
      {/* Title Section */}
      <div className="q1-title-section">
        <h2 className="q1-title">Your Current Address</h2>
        <p className="q1-subtitle">
          We need your current address to find your finance agreements
        </p>
        <HouseIcon className="q1-icon" />
      </div>

      {/* Form Section */}
      {renderForm()}
    </StepLayout>
  );
}
