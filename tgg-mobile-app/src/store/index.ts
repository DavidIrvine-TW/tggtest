export { store } from './store';
export type { RootState, AppDispatch } from './store';
export {
  setStep,
  nextStep,
  prevStep,
  setPostcode,
  setAddressField,
  setFullAddress,
  setPersonalField,
  setMobile,
  setEmail,
  setSignature,
  setAgreements,
  toggleAgreementSelection,
  addAgreement,
  setRating,
  setIsSubmitting,
  setIsSubmitted,
  setError,
  clearErrors,
  resetForm,
} from './formSlice';
export type { FormStep } from './formSlice';
