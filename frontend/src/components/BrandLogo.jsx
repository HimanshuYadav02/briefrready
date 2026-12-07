import React from 'react';

export default function BrandLogo({ variant = 'dark', size = 34 }) {
  const textColor = variant === 'light' ? '#FFFFFF' : '#0B1F3A';
  const accentColor = variant === 'light' ? '#2DD4BF' : '#0D9488';

  return (
    <span style={{ display: 'inline-flex', alignItems: 'center', gap: 10 }}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 48 48"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="br-logo-bg" x1="0" y1="0" x2="48" y2="48" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={variant === 'light' ? '#163A66' : '#0B1F3A'} />
            <stop offset="100%" stopColor={variant === 'light' ? '#1E4E8C' : '#163A66'} />
          </linearGradient>
          <linearGradient id="br-logo-teal" x1="12" y1="12" x2="44" y2="44" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#14B8A6" />
            <stop offset="100%" stopColor="#0D9488" />
          </linearGradient>
        </defs>
        <rect width="48" height="48" rx="12" fill="url(#br-logo-bg)" />
        <path
          d="M13.5 12C13.5 10.3431 14.8431 9 16.5 9H27L34.5 16.5V36C34.5 37.6569 33.1569 39 31.5 39H16.5C14.8431 39 13.5 37.6569 13.5 36V12Z"
          fill="#FFFFFF"
        />
        <path d="M27 9L34.5 16.5H28.5C27.6716 16.5 27 15.8284 27 15V9Z" fill="#CBD5E1" />
        <rect x="17.25" y="19.5" width="12" height="2.25" rx="1.125" fill="#0B1F3A" />
        <rect x="17.25" y="24" width="9" height="2.25" rx="1.125" fill="#64748B" />
        <circle cx="32" cy="32" r="7.5" fill="url(#br-logo-teal)" stroke="#FFFFFF" strokeWidth="2" />
        <path
          d="M28.8 32.1L30.9 34.2L35.3 29.8"
          stroke="#FFFFFF"
          strokeWidth="2.1"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span
        style={{
          fontFamily: 'var(--font-display)',
          fontWeight: 800,
          fontSize: '1.22rem',
          letterSpacing: '-0.03em',
          color: textColor
        }}
      >
        Brief<span style={{ color: accentColor }}>Ready</span>
      </span>
    </span>
  );
}
