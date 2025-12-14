/**
 * validtae email address
 * @param email - The email string to validate
 * @returns Error message if invalid, null if valid
 */
export const validateEmail = (email: string): string | null => {
  if (!email || email.trim() === '') {
    return 'Email is required';
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }

  return null;
};

/**
 * Validate phone 
 * Must contain only digits, 10-15 characters
 * @param mobile - The mobile number string to validate
 * @returns Error message if invalid, null if valid
 */
export const validateMobile = (mobile: string): string | null => {
  if (!mobile || mobile.trim() === '') {
    return 'Mobile number is required';
  }

  const digitsOnly = mobile.replace(/\D/g, '');

  if (digitsOnly !== mobile) {
    return 'Mobile number should contain only digits';
  }

  if (digitsOnly.length < 10 || digitsOnly.length > 15) {
    return 'Mobile number must be between 10-15 digits';
  }

  return null;
};

/**
 * Validate entire form
 * @param email - Email to validate
 * @param mobile - Mobile number to validate
 * @returns Object with validation errors
 */
export const validateForm = (
  email: string,
  mobile: string
): { email: string | null; mobile: string | null; isValid: boolean } => {
  const emailError = validateEmail(email);
  const mobileError = validateMobile(mobile);

  return {
    email: emailError,
    mobile: mobileError,
    isValid: !emailError && !mobileError,
  };
};
