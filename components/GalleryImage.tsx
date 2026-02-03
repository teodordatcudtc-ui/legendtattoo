'use client';

import Image from 'next/image';
import { useState } from 'react';

type Props = {
  id: number;
  alt: string;
  className?: string;
  fill?: boolean;
  sizes?: string;
};

/** Afișează imaginea din public/gallery/{id}.jpg; dacă lipsește, arată un placeholder. */
export function GalleryImage({ id, alt, className = '', fill = true, sizes }: Props) {
  const [error, setError] = useState(false);
  const src = `/gallery/${id}.jpg`;

  if (error) {
    return (
      <div
        className={`absolute inset-0 bg-brand-surface bg-cover bg-center bg-no-repeat ${className}`}
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 400 400'%3E%3Cdefs%3E%3ClinearGradient id='g' x1='0%25' y1='0%25' x2='100%25' y2='100%25'%3E%3Cstop offset='0%25' style='stop-color:%23141414'/%3E%3Cstop offset='100%25' style='stop-color:%230a0a0a'/%3E%3C/linearGradient%3E%3C/defs%3E%3Crect fill='url(%23g)' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23c9a227' font-size='14' opacity='0.2'%3E%23${id}%3C/text%3E%3C/svg%3E")`,
        }}
        aria-hidden
      />
    );
  }

  return (
    <Image
      src={src}
      alt={alt}
      fill={fill}
      className={className}
      sizes={sizes}
      onError={() => setError(true)}
    />
  );
}
