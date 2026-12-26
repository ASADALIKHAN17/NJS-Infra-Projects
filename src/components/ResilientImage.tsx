"use client";

import {useState} from 'react';
import Image from 'next/image';
import {Building2} from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  sizes?: string;
  priority?: boolean;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  sizes = '100vw',
  priority = false,
}: ResilientImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F8FAFC] via-[#F1F5F9] to-[#E2E8F0] p-8 text-center text-[#374151] ${className}`}
      >
        <Building2 className="mb-3 h-8 w-8 text-[#C2410C]" strokeWidth={1.5} />
        <p className="font-display text-sm font-semibold tracking-tight text-[#111827]">
          {fallbackTitle || 'NJS Infra Projects'}
        </p>
        <p className="mt-1 max-w-xs text-xs text-[#6B7280]">{alt}</p>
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
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
