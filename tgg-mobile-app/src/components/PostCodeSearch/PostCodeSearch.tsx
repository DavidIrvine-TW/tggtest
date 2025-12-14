'use client';

import './PostCodeSearch.css';
import AddressLine from '../AddressLine/AddressLine';

export type PostCodeSearchVariant = 'default' | 'expanded';

interface PostCodeSearchProps {
  variant?: PostCodeSearchVariant;
  postcode?: string;
  onPostcodeChange?: (value: string) => void;
  onSearch?: () => void;
  addressData?: {
    addressLine1?: string;
    addressLine2?: string;
    townCity?: string;
    county?: string;
  };
  onAddressChange?: (field: string, value: string) => void;
  onAddressBlur?: (field: string, value: string) => void;
  error?: boolean;
  errors?: {
    addressLine1?: string | null;
    townCity?: string | null;
  };
  className?: string;
}

export default function PostCodeSearch({
  variant = 'default',
  postcode = '',
  onPostcodeChange,
  onSearch,
  addressData = {},
  onAddressChange,
  onAddressBlur,
  error = false,
  errors = {},
  className = '',
}: PostCodeSearchProps) {
  const isSearchEnabled = postcode.trim().length > 0;

  if (variant === 'default') {
    return (
      <div className={`postcode-search ${className}`}>
        <p className="postcode-search-label">Enter your postcode and tap &apos;Search&apos;.</p>
        <div className="postcode-search-row">
          <input
            type="text"
            className={`postcode-search-input ${error ? 'postcode-search-input-error' : ''}`}
            placeholder="Postcode"
            value={postcode}
            onChange={(e) => onPostcodeChange?.(e.target.value.toUpperCase())}
          />
          <button
            className={`postcode-search-button ${
              isSearchEnabled ? 'postcode-search-button-active' : 'postcode-search-button-disabled'
            }`}
            onClick={isSearchEnabled ? onSearch : undefined}
            disabled={!isSearchEnabled}
          >
            Search
          </button>
        </div>
      </div>
    );
  }

  // Expanded variant with address fields
  return (
    <div className={`postcode-search-expanded ${className}`}>
      {/* Postcode field (filled state) */}
      <div className="postcode-search">
        <p className="postcode-search-label">Enter your postcode and tap &apos;Search&apos;.</p>
        <div className="postcode-search-row">
          <input
            type="text"
            className="postcode-search-input"
            placeholder="Postcode"
            value={postcode}
            onChange={(e) => onPostcodeChange?.(e.target.value.toUpperCase())}
          />
          <button
            className="postcode-search-button postcode-search-button-disabled"
            disabled
          >
            Search
          </button>
        </div>
      </div>

      {/* Address Fields */}
      <div className="postcode-search-address-fields">
        <div className="postcode-search-field-wrapper">
          <AddressLine
            placeholder="Address Line 1"
            value={addressData.addressLine1 || ''}
            onChange={(value) => onAddressChange?.('addressLine1', value)}
            onBlur={() => onAddressBlur?.('addressLine1', addressData.addressLine1 || '')}
            error={!!errors.addressLine1}
          />
          {errors.addressLine1 && <p className="postcode-search-error">{errors.addressLine1}</p>}
        </div>
        <AddressLine
          placeholder="Address Line 2"
          value={addressData.addressLine2 || ''}
          onChange={(value) => onAddressChange?.('addressLine2', value)}
        />
        <div className="postcode-search-field-wrapper">
          <AddressLine
            placeholder="Town/City"
            value={addressData.townCity || ''}
            onChange={(value) => onAddressChange?.('townCity', value)}
            onBlur={() => onAddressBlur?.('townCity', addressData.townCity || '')}
            error={!!errors.townCity}
          />
          {errors.townCity && <p className="postcode-search-error">{errors.townCity}</p>}
        </div>
        <AddressLine
          placeholder="County"
          value={addressData.county || ''}
          onChange={(value) => onAddressChange?.('county', value)}
        />
      </div>

      <p className="postcode-search-helper">
        Please check the details above are correct before continuing.
      </p>
    </div>
  );
}
