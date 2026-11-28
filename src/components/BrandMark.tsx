import React from 'react';

type BrandVariant = 'dark' | 'light' | 'orange';

const fills: Record<BrandVariant, { primary: string; accent: string }> = {
  dark: { primary: '#141310', accent: '#D94B16' },
  light: { primary: '#FFFCF5', accent: '#FF9E6E' },
  orange: { primary: '#D94B16', accent: '#141310' },
};

/**
 * Consistent KP geometric monogram used across navigation, hero, sections, and case studies.
 */
export function BrandMark({
  variant = 'dark',
  size = 36,
  lockup = false,
  animated = false,
  className = '',
}: {
  variant?: BrandVariant;
  size?: number;
  lockup?: boolean;
  animated?: boolean;
  className?: string;
}) {
  const { primary, accent } = fills[variant];
  const width = Math.round(size * (375 / 310));

  const svg = (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="90 105 375 310"
      width={width}
      height={size}
      role="img"
      aria-label="KP monogram"
      className={`brand-svg ${animated ? 'brand-svg-animated' : ''} ${className}`.trim()}
    >
      <path className="kp-stroke-1" fill={primary} d="M126 142H180V234L126 288Z" />
      <path
        className="kp-stroke-2"
        fill={primary}
        d="M126 296L282 142H381C408 142 428 162 428 190C428 206 420 220 408 232L341 289H277L374 190H270L126 337Z"
      />
      <path className="kp-stroke-3" fill={accent} d="M225 252L342 378H261L184 295Z" />
    </svg>
  );

  if (!lockup) return svg;

  return (
    <span className={`brand-lockup brand-lockup-${variant} ${className}`.trim()}>
      {svg}
      <span className="brand-lockup-divider" aria-hidden="true" />
      <span className="brand-lockup-text">
        <strong>KAVYAAN PESWANI</strong>
        <small>INDEPENDENT BUILDER</small>
      </span>
    </span>
  );
}
