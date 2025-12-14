'use client';

import './Q2PersonalDetails.css';
import { useAppSelector, useAppDispatch } from '../../../hooks';
import { setStep, setPersonalField, setError } from '../../../store/formSlice';
import { StepLayout, CTA, DropDown, AddressLine } from '../../../components';

const TITLE_OPTIONS = [
  { value: 'mr', label: 'Mr' },
  { value: 'mrs', label: 'Mrs' },
  { value: 'ms', label: 'Ms' },
  { value: 'miss', label: 'Miss' },
  { value: 'dr', label: 'Dr' },
];

export default function Q2PersonalDetails() {
  const dispatch = useAppDispatch();
  const personal = useAppSelector((state) => state.form.personal);
  const errors = useAppSelector((state) => state.form.errors);

  const validateFirstName = (value: string): string | null => {
    if (!value.trim()) return 'First name is required';
    if (value.trim().length < 2) return 'Must be at least 2 characters';
    return null;
  };

  const validateSurname = (value: string): string | null => {
    if (!value.trim()) return 'Surname is required';
    if (value.trim().length < 2) return 'Must be at least 2 characters';
    return null;
  };

  const validateDob = (day: string, month: string, year: string): string | null => {
    if (!day || !month || !year) return 'Date of birth is required';

    const d = parseInt(day, 10);
    const m = parseInt(month, 10);
    const y = parseInt(year, 10);

    if (d < 1 || d > 31) return 'Invalid day';
    if (m < 1 || m > 12) return 'Invalid month';
    if (y < 1900 || y > new Date().getFullYear() - 18) return 'Must be 18 or older';

    return null;
  };

  const handleFieldChange = (field: string, value: string) => {
    dispatch(setPersonalField({
      field: field as 'title' | 'firstName' | 'surname' | 'dobDay' | 'dobMonth' | 'dobYear',
      value
    }));
  };

  const handleFirstNameBlur = () => {
    const error = validateFirstName(personal.firstName);
    dispatch(setError({ field: 'firstName', error }));
  };

  const handleSurnameBlur = () => {
    const error = validateSurname(personal.surname);
    dispatch(setError({ field: 'surname', error }));
  };

  const handleDobBlur = () => {
    const error = validateDob(personal.dobDay, personal.dobMonth, personal.dobYear);
    dispatch(setError({ field: 'dob', error }));
  };

  const handleNext = () => {
    // Validate all fields
    const firstNameError = validateFirstName(personal.firstName);
    const surnameError = validateSurname(personal.surname);
    const dobError = validateDob(personal.dobDay, personal.dobMonth, personal.dobYear);
    const titleError = !personal.title ? 'Please select a title' : null;

    dispatch(setError({ field: 'title', error: titleError }));
    dispatch(setError({ field: 'firstName', error: firstNameError }));
    dispatch(setError({ field: 'surname', error: surnameError }));
    dispatch(setError({ field: 'dob', error: dobError }));

    if (titleError || firstNameError || surnameError || dobError) return;

    dispatch(setStep('q3'));
  };

  const isFormComplete =
    personal.title !== '' &&
    personal.firstName.trim().length >= 2 &&
    personal.surname.trim().length >= 2 &&
    personal.dobDay.trim() !== '' &&
    personal.dobMonth.trim() !== '' &&
    personal.dobYear.trim() !== '';

  return (
    <StepLayout
      bannerText="32.62 million drivers at risk of losing out on compensation"
      trustVariant="short"
    >
      {/* Title Section */}
      <div className="q2-title-section">
        <h2 className="q2-title">Your Personal Details</h2>
        <p className="q2-subtitle">
          Your current personal details are essential to search for all finance agreements attached to your name.
        </p>
      </div>

      {/* Form Section */}
      <div className="q2-form">
        {/* Title Dropdown */}
        <div className="q2-field-wrapper">
          <DropDown
            options={TITLE_OPTIONS}
            value={personal.title}
            placeholder="Title"
            onChange={(value) => handleFieldChange('title', value)}
            width="88px"
          />
          {errors.title && <p className="q2-error-message">{errors.title}</p>}
        </div>

        {/* First Name */}
        <div className="q2-field-wrapper">
          <AddressLine
            placeholder="First Name"
            value={personal.firstName}
            onChange={(value) => handleFieldChange('firstName', value)}
            onBlur={handleFirstNameBlur}
            error={!!errors.firstName}
          />
          {errors.firstName && <p className="q2-error-message">{errors.firstName}</p>}
        </div>

        {/* Surname */}
        <div className="q2-field-wrapper">
          <AddressLine
            placeholder="Surname"
            value={personal.surname}
            onChange={(value) => handleFieldChange('surname', value)}
            onBlur={handleSurnameBlur}
            error={!!errors.surname}
          />
          {errors.surname && <p className="q2-error-message">{errors.surname}</p>}
        </div>

        {/* Date of Birth */}
        <div className="q2-dob-section">
          <p className="q2-dob-label">Date of Birth</p>
          <div className="q2-dob-inputs">
            <input
              type="text"
              className={`q2-dob-input ${errors.dob ? 'q2-dob-input-error' : ''}`}
              placeholder="DD"
              maxLength={2}
              value={personal.dobDay}
              onChange={(e) => handleFieldChange('dobDay', e.target.value.replace(/\D/g, ''))}
              onBlur={handleDobBlur}
            />
            <input
              type="text"
              className={`q2-dob-input ${errors.dob ? 'q2-dob-input-error' : ''}`}
              placeholder="MM"
              maxLength={2}
              value={personal.dobMonth}
              onChange={(e) => handleFieldChange('dobMonth', e.target.value.replace(/\D/g, ''))}
              onBlur={handleDobBlur}
            />
            <input
              type="text"
              className={`q2-dob-input ${errors.dob ? 'q2-dob-input-error' : ''}`}
              placeholder="YYYY"
              maxLength={4}
              value={personal.dobYear}
              onChange={(e) => handleFieldChange('dobYear', e.target.value.replace(/\D/g, ''))}
              onBlur={handleDobBlur}
            />
          </div>
          {errors.dob && <p className="q2-error-message">{errors.dob}</p>}
        </div>

        {/* Next Button */}
        <CTA
          text="Next >"
          state={isFormComplete ? 'active' : 'disabled'}
          animation="off"
          onClick={handleNext}
        />
      </div>
    </StepLayout>
  );
}
