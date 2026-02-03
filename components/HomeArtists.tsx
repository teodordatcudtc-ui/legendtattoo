'use client';

import { useState } from 'react';
import Image from 'next/image';
import { ARTISTS } from '@/lib/constants';

export function HomeArtists() {
  return (
    <section
      className="relative py-20 md:py-28 overflow-hidden bg-brand-surface border-t border-brand-border"
      aria-labelledby="artists-heading"
    >
      <div className="absolute top-0 left-0 w-[40%] h-full bg-gradient-to-r from-brand-accent/5 to-transparent" />
      <div className="relative max-w-[1600px] mx-auto px-5 md:px-8">
        <h2
          id="artists-heading"
          className="font-display text-4xl md:text-5xl lg:text-6xl text-brand-text leading-[0.95] mb-4"
        >
          Artiștii noștri
        </h2>
        <p className="text-brand-text-muted text-lg max-w-xl mb-12 md:mb-16">
          Echipa Legend Tattoo – fiecare cu stilul și experiența proprie.
        </p>

        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 md:gap-6" aria-label="Listă artiști tatuatori">
          {ARTISTS.map((artist) => (
            <ArtistCard key={artist.slug} name={artist.name} slug={artist.slug} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ArtistCard({ name, slug }: { name: string; slug: string }) {
  const [imgError, setImgError] = useState(false);
  const imgPath = `/artists/${slug}.jpg`;

  return (
    <li className="group">
      <div className="aspect-[3/4] relative overflow-hidden bg-brand-border/40 rounded-sm">
        {!imgError ? (
          <Image
            src={imgPath}
            alt={name}
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
            sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 20vw"
            onError={() => setImgError(true)}
          />
        ) : (
          <div
            className="absolute inset-0 flex items-center justify-center bg-brand-surface text-brand-accent font-display text-4xl"
            aria-hidden
          >
            {name.charAt(0)}
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/90 via-transparent to-transparent" />
        <span className="absolute bottom-3 left-3 right-3 text-brand-text font-semibold text-sm uppercase tracking-wider">
          {name}
        </span>
      </div>
    </li>
  );
}
