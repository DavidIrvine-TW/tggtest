'use client';

import './Q4Signature.css';
import { useAppSelector, useAppDispatch } from '../../../hooks';
import { setStep, setSignature } from '../../../store/formSlice';
import { StepLayout, CTA, Signature } from '../../../components';

export default function Q4Signature() {
  const dispatch = useAppDispatch();
  const personal = useAppSelector((state) => state.form.personal);
  const agreements = useAppSelector((state) => state.form.agreements);
  const hasSignature = useAppSelector((state) => state.form.hasSignature);

  const handleSignatureChange = (hasSign: boolean, dataUrl: string | null) => {
    dispatch(setSignature({ hasSignature: hasSign, dataUrl }));
  };

  const handleSubmit = () => {
    dispatch(setStep('q5'));
  };

  const claimCount = agreements.length;

  return (
    <StepLayout
      bannerText="Final step! Your claim is 100% no-win, no-fee!"
      trustVariant="short"
    >
      {/* Signature Component */}
      <Signature
        userName={personal.firstName || 'David'}
        claimCount={claimCount}
        onChange={handleSignatureChange}
      />

      {/* Statistic */}
      <p className="q4-statistic">
        Up to <span className="q4-statistic-highlight">9 out of 10 car finance agreements</span> are affected*
      </p>

      {/* Submit Button */}
      <CTA
        text="Submit Claim & Reveal"
        state={hasSignature ? 'active' : 'disabled'}
        color="green"
        animation="big"
        onClick={handleSubmit}
      />
    </StepLayout>
  );
}
