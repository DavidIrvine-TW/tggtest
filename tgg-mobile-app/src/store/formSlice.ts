import { createSlice, PayloadAction } from '@reduxjs/toolkit';

// Step tracking
export type FormStep = 'landing' | 'q1' | 'q1.1' | 'q1.2' | 'q2' | 'q3' | 'q4' | 'q5';

// Address data
interface AddressData {
  postcode: string;
  addressLine1: string;
  addressLine2: string;
  townCity: string;
  county: string;
}

// Personal details
interface PersonalDetails {
  title: string;
  firstName: string;
  surname: string;
  dobDay: string;
  dobMonth: string;
  dobYear: string;
}

// Contact info
interface ContactInfo {
  mobile: string;
  email: string;
}

// Agreement found
interface Agreement {
  id: string;
  regNumber: string;
  lenderName: string;
  dateOfAgreement: string;
  carImage?: string;
  carName?: string;
  selected: boolean;
}

// Full form state
interface FormState {
  currentStep: FormStep;
  address: AddressData;
  personal: PersonalDetails;
  contact: ContactInfo;
  hasSignature: boolean;
  signatureDataUrl: string | null;
  agreements: Agreement[];
  rating: number;
  isSubmitting: boolean;
  isSubmitted: boolean;
  errors: Record<string, string | null>;
}

const initialState: FormState = {
  currentStep: 'landing',
  address: {
    postcode: '',
    addressLine1: '',
    addressLine2: '',
    townCity: '',
    county: '',
  },
  personal: {
    title: '',
    firstName: '',
    surname: '',
    dobDay: '',
    dobMonth: '',
    dobYear: '',
  },
  contact: {
    mobile: '',
    email: '',
  },
  hasSignature: false,
  signatureDataUrl: null,
  agreements: [],
  rating: 0,
  isSubmitting: false,
  isSubmitted: false,
  errors: {},
};

const formSlice = createSlice({
  name: 'form',
  initialState,
  reducers: {
    // Steps
    setStep: (state, action: PayloadAction<FormStep>) => {
      state.currentStep = action.payload;
    },
    nextStep: (state) => {
      const steps: FormStep[] = ['landing', 'q1', 'q1.1', 'q1.2', 'q2', 'q3', 'q4', 'q5'];
      const currentIndex = steps.indexOf(state.currentStep);
      if (currentIndex < steps.length - 1) {
        state.currentStep = steps[currentIndex + 1];
      }
    },
    prevStep: (state) => {
      const steps: FormStep[] = ['landing', 'q1', 'q1.1', 'q1.2', 'q2', 'q3', 'q4', 'q5'];
      const currentIndex = steps.indexOf(state.currentStep);
      if (currentIndex > 0) {
        state.currentStep = steps[currentIndex - 1];
      }
    },

    // Address 
    setPostcode: (state, action: PayloadAction<string>) => {
      state.address.postcode = action.payload;
      state.errors.postcode = null;
    },
    setAddressField: (state, action: PayloadAction<{ field: keyof AddressData; value: string }>) => {
      state.address[action.payload.field] = action.payload.value;
      state.errors[action.payload.field] = null;
    },
    setFullAddress: (state, action: PayloadAction<Partial<AddressData>>) => {
      state.address = { ...state.address, ...action.payload };
    },

    // Personal 
    setPersonalField: (state, action: PayloadAction<{ field: keyof PersonalDetails; value: string }>) => {
      state.personal[action.payload.field] = action.payload.value;
      state.errors[action.payload.field] = null;
    },

    // Contact 
    setMobile: (state, action: PayloadAction<string>) => {
      state.contact.mobile = action.payload;
      state.errors.mobile = null;
    },
    setEmail: (state, action: PayloadAction<string>) => {
      state.contact.email = action.payload;
      state.errors.email = null;
    },

    // Signature 
    setSignature: (state, action: PayloadAction<{ hasSignature: boolean; dataUrl: string | null }>) => {
      state.hasSignature = action.payload.hasSignature;
      state.signatureDataUrl = action.payload.dataUrl;
    },

    // Agreements 
    setAgreements: (state, action: PayloadAction<Agreement[]>) => {
      state.agreements = action.payload;
    },
    toggleAgreementSelection: (state, action: PayloadAction<string>) => {
      const agreement = state.agreements.find((a) => a.id === action.payload);
      if (agreement) {
        agreement.selected = !agreement.selected;
      }
    },
    addAgreement: (state, action: PayloadAction<Agreement>) => {
      state.agreements.push(action.payload);
    },

    // Rating
    setRating: (state, action: PayloadAction<number>) => {
      state.rating = action.payload;
    },

    // Submission
    setIsSubmitting: (state, action: PayloadAction<boolean>) => {
      state.isSubmitting = action.payload;
    },
    setIsSubmitted: (state, action: PayloadAction<boolean>) => {
      state.isSubmitted = action.payload;
    },

    // Errors
    setError: (state, action: PayloadAction<{ field: string; error: string | null }>) => {
      state.errors[action.payload.field] = action.payload.error;
    },
    clearErrors: (state) => {
      state.errors = {};
    },

    // Reset
    resetForm: () => initialState,
  },
});

export const {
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
} = formSlice.actions;

export default formSlice.reducer;
