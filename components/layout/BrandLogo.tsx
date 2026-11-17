'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface BrandLogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'lockup' | 'horizontal' | 'vertical' | 'mark';
  href?: string;
  priority?: boolean;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  className = '',
  size = 'md',
  variant = 'lockup',
  href = '/',
  priority = true
}) => {
  const markSizeMap = {
    sm: 28,
    md: 34,
    lg: 42,
    xl: 52,
  };

  const markSize = markSizeMap[size];

  if (variant === 'lockup' || variant === 'horizontal') {
    const logoContent = (
      <div className={`inline-flex items-center gap-3 transition-opacity duration-300 hover:opacity-95 ${className}`}>
        <Image
          src="/images/nextmillion-mark.png"
          alt="NextMillion Realty logo"
          width={markSize}
          height={markSize}
          priority={priority}
          className="rounded-md object-contain flex-shrink-0"
        />
        <span className="flex flex-col leading-none select-none">
          <span className="text-base sm:text-lg lg:text-xl font-semibold tracking-tight whitespace-nowrap text-gold-grad">
            NextMillion
          </span>
          <span className="font-mono text-[8px] sm:text-[9px] tracking-[0.52em] uppercase text-[#D9B878]/75 mt-1 font-medium">
            Realty
          </span>
        </span>
      </div>
    );

    if (!href) return logoContent;
    return (
      <Link href={href} className="inline-block focus:outline-none" aria-label="NextMillion Realty Home">
        {logoContent}
      </Link>
    );
  }

  // Vertical or Mark fallback
  const heightMap = {
    sm: variant === 'vertical' ? 58 : 32,
    md: variant === 'vertical' ? 76 : 40,
    lg: variant === 'vertical' ? 96 : 52,
    xl: variant === 'vertical' ? 128 : 64,
  };

  const targetHeight = heightMap[size];
  const targetWidth = Math.round(
    variant === 'mark' ? targetHeight * (347 / 397) : targetHeight * (788 / 604)
  );

  const src = variant === 'mark' ? '/images/nextmillion-mark.png' : '/images/nextmillion-logo-transparent.png';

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
        className="object-contain h-full w-auto select-none"
      />
    </div>
  );

  if (!href) return logoElement;
  return (
    <Link href={href} className="inline-block focus:outline-none" aria-label="NextMillion Realty Home">
      {logoElement}
    </Link>
  );
};
