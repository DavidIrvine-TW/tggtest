'use client';

import './Line.css';

interface LineProps {
  className?: string;
}

export default function Line({ className = '' }: LineProps) {
  return <div className={`line-separator ${className}`} />;
}
