import type { BrandIconType } from '../constants';

export function BrandlyEmblem({ className = 'h-6 w-6' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden>
      <rect x="2" y="2" width="28" height="28" rx="8" fill="#C8FF3E" />
      <path
        d="M10 9h7.5a4.5 4.5 0 0 1 3.1 7.7A4.75 4.75 0 0 1 18 24H10V9Zm4 6h3.2a1.75 1.75 0 0 0 0-3.5H14V15Zm0 5.5h3.8a1.9 1.9 0 0 0 0-3.8H14v3.8Z"
        fill="#070709"
      />
    </svg>
  );
}

export function BrandIcon({
  type,
  className = 'h-6 w-6',
}: {
  type: BrandIconType;
  className?: string;
}) {
  switch (type) {
    case 'frame':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect
            x="4"
            y="6"
            width="24"
            height="20"
            rx="2.5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          <rect x="10" y="12" width="12" height="8" rx="1" fill="currentColor" opacity="0.4" />
        </svg>
      );
    case 'peak':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <path
            d="M4 26 L16 6 L28 26 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M12 26 L16 18 L20 26" fill="currentColor" opacity="0.4" />
        </svg>
      );
    case 'luma':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="2" />
          <circle cx="16" cy="16" r="4" fill="currentColor" />
        </svg>
      );
    case 'arc':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <path d="M6 24 Q16 4 26 24" fill="none" stroke="currentColor" strokeWidth="2" />
          <line x1="6" y1="24" x2="26" y2="24" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
    case 'pixel':
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <rect x="6" y="6" width="8" height="8" rx="1.5" fill="currentColor" />
          <rect x="18" y="6" width="8" height="8" rx="1.5" fill="currentColor" opacity="0.55" />
          <rect x="6" y="18" width="8" height="8" rx="1.5" fill="currentColor" opacity="0.55" />
          <rect x="18" y="18" width="8" height="8" rx="1.5" fill="currentColor" opacity="0.25" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 32 32" className={className} aria-hidden>
          <path d="M8 8 H24 V24 H8 Z" fill="none" stroke="currentColor" strokeWidth="2" />
          <path d="M12 16 H20" stroke="currentColor" strokeWidth="2" />
        </svg>
      );
  }
}
