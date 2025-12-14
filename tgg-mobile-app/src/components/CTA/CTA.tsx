'use client';

import './CTA.css';
import { SearchIcon, ArrowRight } from '../icons';

export type CTAText =
  | 'Start Free Search >'
  | 'Find My Agreements'
  | 'Search'
  | 'Search >'
  | 'Next >'
  | 'Submit >'
  | 'Submit Claim & Reveal'
  | 'Add Other Reg'
  | 'See more lenders'
  | 'Click to upload';

export type CTAState = 'active' | 'disabled';
export type CTAColor = 'red' | 'green';
export type CTAAnimation = 'big' | 'small' | 'off';

interface CTAProps {
  text?: CTAText;
  state?: CTAState;
  color?: CTAColor;
  animation?: CTAAnimation;
  onClick?: () => void;
  className?: string;
}

export default function CTA({
  text = 'Find My Agreements',
  state = 'active',
  color = 'red',
  animation = 'big',
  onClick,
  className = '',
}: CTAProps) {
  const isActive = state === 'active';
  const isGreen = color === 'green';
  const hasShadow = animation === 'big';

  // show icon?
  const showSearchIcon = text === 'Find My Agreements' || text === 'Start Free Search >';
  const showArrowIcon = text.includes('>') && !showSearchIcon;

  // create class names
  const buttonClasses = [
    'cta-button',
    isActive
      ? isGreen
        ? 'cta-button-green'
        : 'cta-button-active'
      : 'cta-button-disabled',
    !hasShadow && isActive ? 'cta-button-no-shadow' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      className={buttonClasses}
      onClick={isActive ? onClick : undefined}
      disabled={!isActive}
      type="button"
    >
      {showSearchIcon && <SearchIcon className="cta-icon" />}
      <span>{text.replace(' >', '')}</span>
      {showArrowIcon && <ArrowRight className="cta-arrow" />}
    </button>
  );
}
