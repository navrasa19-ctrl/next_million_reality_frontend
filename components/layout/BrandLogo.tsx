'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'horizontal' | 'vertical' | 'mark';
  href?: string;
  priority?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'horizontal',
  href = '/',
  priority = true
}) => {
  // Height sizing across variants
  const heightMap = {
    sm: variant === 'horizontal' ? 36 : variant === 'vertical' ? 58 : 32,
    md: variant === 'horizontal' ? 44 : variant === 'vertical' ? 76 : 40,
    lg: variant === 'horizontal' ? 56 : variant === 'vertical' ? 96 : 52,
    xl: variant === 'horizontal' ? 72 : variant === 'vertical' ? 128 : 64,
  };

  const targetHeight = heightMap[size];

  // Precise aspect ratios matching processed assets:
  // Horizontal (nextmillion-horizontal.png): 511 x 140 (~3.65)
  // Mark (nextmillion-mark.png): 347 x 397 (~0.874)
  // Vertical (nextmillion-logo-transparent.png): 788 x 604 (~1.305)
  const targetWidth = Math.round(
    variant === 'horizontal'
      ? targetHeight * (511 / 140)
      : variant === 'mark'
      ? targetHeight * (347 / 397)
      : targetHeight * (788 / 604)
  );

  const src =
    variant === 'mark'
      ? '/images/nextmillion-mark.png'
      : variant === 'vertical'
      ? '/images/nextmillion-logo-transparent.png'
      : '/images/nextmillion-horizontal.png';

  const logoElement = (
    <div
      className={`inline-flex items-center transition-all duration-300 group hover:opacity-95 ${className}`}
      style={{ height: targetHeight }}
    >
      <Image
        src={src}
        alt="NextMillion Realty"
        width={targetWidth}
        height={targetHeight}
        priority={priority}
        className="object-contain h-full w-auto select-none transition-transform duration-300 group-hover:scale-[1.02] drop-shadow-[0_2px_10px_rgba(217,169,79,0.22)] [data-theme='light']_&:drop-shadow-[0_1px_3px_rgba(23,18,10,0.25)]"
      />
    </div>
  );

  if (!href) return logoElement;

  return (
    <Link
      href={href}
      className="inline-block focus:outline-none focus:ring-1 focus:ring-[var(--bright)]/50 rounded"
      aria-label="NextMillion Realty Home"
    >
      {logoElement}
    </Link>
  );
};
