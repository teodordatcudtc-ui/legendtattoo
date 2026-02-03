import Link from 'next/link';
import { GalleryImage } from '@/components/GalleryImage';

/* Preview homepage: primele 6 imagini din public/gallery/ (1.jpg … 6.jpg). Rând 1 = 2×16:9, rând 2 = 4×1:1 */
const HOME_GALLERY_ITEMS = [
  { id: 1, aspect: 'wide' as const },
  { id: 2, aspect: 'wide' as const },
  { id: 3, aspect: 'square' as const },
  { id: 4, aspect: 'square' as const },
  { id: 5, aspect: 'square' as const },
  { id: 6, aspect: 'square' as const },
];

export function HomeGallery() {
  return (
    <section
      className="relative py-20 md:py-28 overflow-hidden bg-brand-bg border-t border-brand-border"
      aria-labelledby="home-gallery-heading"
    >
      <div className="absolute top-0 left-1/2 w-[80%] h-[40%] bg-gradient-to-b from-brand-accent/5 to-transparent -translate-x-1/2" />
      <div className="relative max-w-[1600px] mx-auto px-5 md:px-8">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8 mb-10 md:mb-14">
          <div>
            <h2 id="home-gallery-heading" className="font-display text-4xl md:text-5xl lg:text-6xl text-brand-text leading-[0.95] mb-4">
              Galerie
            </h2>
            <p className="text-brand-text-muted text-lg max-w-md">
              O selecție din lucrările realizate în studio.
            </p>
          </div>
          <Link
            href="/galerie"
            className="inline-flex items-center gap-2 text-brand-accent hover:text-brand-accent-hover font-semibold text-sm uppercase tracking-wider transition-colors shrink-0"
          >
            Vezi toată galeria
            <span aria-hidden>→</span>
          </Link>
        </div>

        {/* Grid ordonat: rând 1 = 2×16:9, rând 2 = 4×1:1, fără spații goale */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-3">
          {HOME_GALLERY_ITEMS.map((item) => (
            <Link
              key={item.id}
              href="/galerie"
              className={`group relative overflow-hidden bg-brand-surface block focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg ${
                item.aspect === 'wide'
                  ? 'md:col-span-2 aspect-[16/9]'
                  : 'aspect-square'
              }`}
            >
              <GalleryImage
                id={item.id}
                alt={`Lucrare ${item.id}`}
                className="object-cover opacity-80 group-hover:opacity-95 transition-opacity duration-300"
                sizes="(max-width: 768px) 50vw, 25vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-bg/60 via-transparent to-transparent" />
              <span className="absolute bottom-3 left-3 right-3 text-brand-text-muted/80 text-xs uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity z-10">
                Lucrare {item.id}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
