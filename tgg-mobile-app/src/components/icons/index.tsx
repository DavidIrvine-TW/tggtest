// SVG Icon Components for PCP Pal

export function SearchIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="17"
      height="17"
      viewBox="0 0 17 17"
      fill="none"
    >
      <circle cx="7" cy="7" r="5.5" stroke="white" strokeWidth="2" />
      <line x1="11" y1="11" x2="15.5" y2="15.5" stroke="white" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function ArrowRight({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="7"
      height="12"
      viewBox="0 0 7 12"
      fill="none"
    >
      <path
        d="M1 1L6 6L1 11"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ArrowDown({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="10"
      height="6"
      viewBox="0 0 10 6"
      fill="none"
    >
      <path
        d="M1 1L5 5L9 1"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function PersonIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="12"
      height="12"
      viewBox="0 0 12 12"
      fill="none"
    >
      <path
        d="M6 6C7.65685 6 9 4.65685 9 3C9 1.34315 7.65685 0 6 0C4.34315 0 3 1.34315 3 3C3 4.65685 4.34315 6 6 6ZM6 7.5C3.99 7.5 0 8.505 0 10.5V12H12V10.5C12 8.505 8.01 7.5 6 7.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

export function HouseIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="60"
      height="60"
      viewBox="0 0 60 60"
      fill="none"
    >
      <path
        d="M30 5L5 25V55H22V38H38V55H55V25L30 5Z"
        stroke="#161823"
        strokeWidth="2"
        fill="none"
      />
    </svg>
  );
}

export function StarIcon({
  className = '',
  filled = false,
  onClick,
  onMouseEnter,
  onMouseLeave,
}: {
  className?: string;
  filled?: boolean;
  onClick?: () => void;
  onMouseEnter?: () => void;
  onMouseLeave?: () => void;
}) {
  return (
    <svg
      className={className}
      width="46"
      height="46"
      viewBox="0 0 46 46"
      fill="none"
      onClick={onClick}
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      <path
        d="M23 4L28.09 14.36L39.51 16.02L31.26 24.05L33.18 35.42L23 30.04L12.82 35.42L14.74 24.05L6.49 16.02L17.91 14.36L23 4Z"
        fill={filled ? "#FFD700" : "#E0E0E0"}
        stroke={filled ? "#FFD700" : "#BDBDBD"}
        strokeWidth="1"
      />
    </svg>
  );
}

export function CheckCircleIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="16"
      height="16"
      viewBox="0 0 16 16"
      fill="none"
    >
      <circle cx="8" cy="8" r="7" stroke="#14D567" strokeWidth="2" fill="none" />
      <path d="M5 8L7 10L11 6" stroke="#14D567" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function PictureIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="22"
      height="22"
      viewBox="0 0 22 22"
      fill="none"
    >
      <rect x="2" y="4" width="18" height="14" rx="2" stroke="#01928D" strokeWidth="2" fill="none" />
      <circle cx="7" cy="9" r="2" fill="#01928D" />
      <path d="M2 15L7 11L11 14L15 10L20 15" stroke="#01928D" strokeWidth="2" />
    </svg>
  );
}

export function PlayIcon({ className = '' }: { className?: string }) {
  return (
    <svg
      className={className}
      width="46"
      height="46"
      viewBox="0 0 46 46"
      fill="none"
    >
      <circle cx="23" cy="23" r="22" stroke="white" strokeWidth="2" fill="rgba(0,0,0,0.5)" />
      <path d="M18 14L32 23L18 32V14Z" fill="white" />
    </svg>
  );
}
