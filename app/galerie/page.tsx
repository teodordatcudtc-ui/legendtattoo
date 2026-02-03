import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE } from '@/lib/constants';
import { GalleryImage } from '@/components/GalleryImage';

export const metadata: Metadata = {
  title: 'Galerie',
  description: `Galerie Legend Tattoo Bucharest – lucrări realizate în studio. ${SITE.address}.`,
};

/* Ordinat pe rânduri: rând 1 = 4×16:9, rând 2 = 4×1:1, rând 3 = 4×4:3, fără goluri */
const GALLERY_ITEMS = Array.from({ length: 12 }, (_, i) => ({
  id: i + 1,
  title: `Lucrare ${i + 1}`,
  aspect: (i < 4 ? 'landscape' : i < 8 ? 'square' : 'portrait') as 'landscape' | 'square' | 'portrait',
}));

export default function GaleriePage() {
  return (
    <article className="pt-20 md:pt-24">
      {/* Hero – asymmetric */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-brand-surface" />
        <div className="absolute bottom-0 right-0 w-[50%] h-[70%] bg-gradient-to-tl from-brand-accent/10 to-transparent" />
        <div className="relative max-w-[1600px] mx-auto px-5 md:px-8">
          <p className="text-brand-text-muted text-xs uppercase tracking-[0.3em] mb-4">
            Galerie
          </p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-brand-text leading-[0.95] max-w-2xl">
            Lucrări
          </h1>
          <p className="text-brand-text-muted text-lg mt-6 max-w-xl">
            O selecție din proiectele realizate în studio. Pentru mai multe, ne găsești pe Instagram.
          </p>
          <a
            href={SITE.instagram}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 mt-6 text-brand-accent hover:text-brand-accent-hover text-sm uppercase tracking-wider transition-colors"
          >
            Instagram →
          </a>
        </div>
      </section>

      {/* Grid ordonat: rând 1 = 4×16:9, rând 2 = 4×1:1, rând 3 = 4×4:3, fără spații goale */}
      <section className="py-12 md:py-20 bg-brand-bg border-t border-brand-border" aria-label="Galerie imagini">
        <div className="max-w-[1600px] mx-auto px-5 md:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
            {GALLERY_ITEMS.map((item) => (
              <div
                key={item.id}
                className={`relative overflow-hidden bg-brand-surface group ${
                  item.aspect === 'landscape'
                    ? 'aspect-[16/9]'
                    : item.aspect === 'portrait'
                    ? 'aspect-[3/4]'
                    : 'aspect-square'
                }`}
              >
                <GalleryImage
                  id={item.id}
                  alt={item.title}
                  className="object-cover opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/70 via-transparent to-transparent" />
                <span className="absolute bottom-4 left-4 right-4 text-brand-text-muted text-xs uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity z-10">
                  {item.title}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-brand-surface border-t border-brand-border">
        <div className="max-w-[1600px] mx-auto px-5 md:px-8 text-center">
          <p className="text-brand-text-muted text-lg mb-6">
            Vrei ceva similar? Trimite-ne o referință și discutăm.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand-accent text-brand-bg font-semibold text-sm uppercase tracking-wider hover:bg-brand-accent-hover transition-colors"
          >
            Programează-te
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </article>
  );
}
