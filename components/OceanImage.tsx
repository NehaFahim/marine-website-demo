'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { Waves } from 'lucide-react';

interface OceanImageProps {
  src: string;
  alt: string;
  className?: string;
  sizes?: string;
  priority?: boolean;
  fallbackLabel?: string;
}

export function OceanImage({
  src,
  alt,
  className = 'object-cover',
  sizes = '100vw',
  priority = false,
  fallbackLabel,
}: OceanImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-primary-container/60 via-surface-container to-surface-container-lowest text-on-surface-variant"
        aria-hidden={alt === ''}
      >
        <Waves className="w-8 h-8 text-secondary/70" aria-hidden="true" />
        {fallbackLabel ? (
          <span className="font-label text-[12px] px-3 text-center text-on-surface-variant/80">
            {fallbackLabel}
          </span>
        ) : null}
      </div>
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      priority={priority}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
