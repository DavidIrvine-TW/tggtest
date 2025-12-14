'use client';

import { useRef, useEffect, useState } from 'react';
import './Signature.css';

interface SignatureProps {
  userName?: string;
  claimCount?: number;
  onChange?: (hasSignature: boolean, dataUrl: string) => void;
  className?: string;
}

export default function Signature({
  userName = 'David',
  claimCount = 3,
  onChange,
  className = '',
}: SignatureProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [hasSignature, setHasSignature] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Set canvas resolution for retina displays
    const dpr = window.devicePixelRatio || 1;
    const rect = canvas.getBoundingClientRect();
    canvas.width = rect.width * dpr;
    canvas.height = rect.height * dpr;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.scale(dpr, dpr);
    ctx.strokeStyle = '#161823';
    ctx.lineWidth = 2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
  }, []);

  const getCoordinates = (e: React.TouchEvent | React.MouseEvent): { x: number; y: number } | null => {
    const canvas = canvasRef.current;
    if (!canvas) return null;

    const rect = canvas.getBoundingClientRect();
    if ('touches' in e) {
      return {
        x: e.touches[0].clientX - rect.left,
        y: e.touches[0].clientY - rect.top,
      };
    }
    return {
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    };
  };

  const startDrawing = (e: React.TouchEvent | React.MouseEvent) => {
    const coords = getCoordinates(e);
    if (!coords) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    setIsDrawing(true);
    ctx.beginPath();
    ctx.moveTo(coords.x, coords.y);
  };

  const draw = (e: React.TouchEvent | React.MouseEvent) => {
    if (!isDrawing) return;
    const coords = getCoordinates(e);
    if (!coords) return;

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    ctx.lineTo(coords.x, coords.y);
    ctx.stroke();
  };

  const stopDrawing = () => {
    if (!isDrawing) return;
    setIsDrawing(false);
    setHasSignature(true);

    const canvas = canvasRef.current;
    if (canvas) {
      const dataUrl = canvas.toDataURL('image/png');
      onChange?.(true, dataUrl);
    }
  };

  const clearSignature = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx || !canvas) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSignature(false);
    onChange?.(false, '');
  };

  return (
    <div className={`signature-container ${className}`}>
      <p className="signature-title">
        I, <span className="signature-title-name">{userName}</span>, wish to claim on{' '}
        <span className="signature-title-name">{claimCount} vehicle(s)</span> and agree to the{' '}
        <span className="signature-title-name">Terms and Conditions</span>.
      </p>

      <div className="signature-canvas-wrapper">
        <canvas
          ref={canvasRef}
          className="signature-canvas"
          onMouseDown={startDrawing}
          onMouseMove={draw}
          onMouseUp={stopDrawing}
          onMouseLeave={stopDrawing}
          onTouchStart={startDrawing}
          onTouchMove={draw}
          onTouchEnd={stopDrawing}
        />
        {!hasSignature && (
          <span className="signature-placeholder">Sign here</span>
        )}
        {hasSignature && (
          <button
            type="button"
            className="signature-clear"
            onClick={clearSignature}
          >
            Clear
          </button>
        )}
      </div>

      <div className="signature-info">
        <p className="signature-info-text">
          <span className="signature-info-bold">100% No Win, No Fee:</span> If your claim is unsuccessful,
          you won&apos;t pay any legal fees.
        </p>
        <p className="signature-info-text">
          <span className="signature-info-bold">Success Fee:</span> If your claim succeeds, Courmacs Legal
          will charge 40% + VAT of the total compensation awarded.
        </p>
      </div>
    </div>
  );
}
