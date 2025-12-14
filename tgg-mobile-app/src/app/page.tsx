'use client';

import { useAppSelector } from '../hooks';
import LandingPage from './steps/LandingPage/LandingPage';
import Q1Address from './steps/Q1Address/Q1Address';
import Q2PersonalDetails from './steps/Q2PersonalDetails/Q2PersonalDetails';
import Q3ContactInfo from './steps/Q3ContactInfo/Q3ContactInfo';
import Q4Signature from './steps/Q4Signature/Q4Signature';
import Q5Results from './steps/Q5Results/Q5Results';

export default function Home() {
  // SPA - navigation handled by Redux state
  const currentStep = useAppSelector((state) => state.form.currentStep);

  const renderStep = () => {
    switch (currentStep) {
      case 'landing': return <LandingPage />;
      case 'q1':
      case 'q1.1':
      case 'q1.2':
        return <Q1Address />;
      case 'q2':
        return <Q2PersonalDetails />;
      case 'q3':
        return <Q3ContactInfo />;
      case 'q4':
        return <Q4Signature />;
      case 'q5':
        return <Q5Results />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <main className="mobile-viewport">
      {renderStep()}
    </main>
  );
}
