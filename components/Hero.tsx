'use client';

import Link from 'next/link';
import { SITE } from '@/lib/constants';

export function Hero() {
  return (
    <section
      className="relative min-h-[90vh] md:min-h-screen flex items-center overflow-hidden"
      aria-label="Hero – Legend Tattoo Bucharest"
    >
      {/* Fundal: imagine (adaugă public/hero-bg.jpg) + overlay întunecat pentru lizibilitate */}
      <div className="absolute inset-0 bg-brand-bg" />
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: 'url(/hero-bg.jpg)' }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-black/60" />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-bg via-brand-bg/90 to-transparent md:from-brand-bg md:via-brand-bg/85 md:to-transparent" />
      <div className="absolute inset-0 opacity-[0.03] bg-[length:200px_200px] bg-no-repeat bg-center bg-[url('data:image/svg+xml,%3Csvg viewBox=\'0 0 256 256\' xmlns=\'http://www.w3.org/2000/svg\'%3E%3Cfilter id=\'n\'%3E%3CfeTurbulence type=\'fractalNoise\' baseFrequency=\'0.8\' numOctaves=\'4\'/%3E%3C/filter%3E%3Crect width=\'100%25\' height=\'100%25\' filter=\'url(%23n)\'/%3E%3C/svg%3E')]" />

      {/* Forme decorative – stânga */}
      <div
        className="absolute left-[-10%] top-[20%] w-[45vw] max-w-[500px] h-[50vw] max-h-[500px] bg-brand-accent/5 rounded-full blur-3xl animate-float"
        aria-hidden
      />
      <div
        className="absolute left-[5%] top-[35%] w-[30vw] max-w-[280px] h-[30vw] max-h-[280px] border border-brand-accent/20 rounded-[40%_60%_70%_30%_/_40%_50%_60%_50%] animate-float"
        style={{ animationDelay: '1s' }}
        aria-hidden
      />

      {/* Conținut – bloc stânga, mai mare */}
      <div className="relative z-20 max-w-[1600px] mx-auto px-5 md:px-8 w-full">
        <div className="max-w-[600px] md:max-w-[640px]">
          <p
            className="text-brand-text-muted text-sm md:text-base uppercase tracking-[0.3em] mb-5 md:mb-6 animate-fade-in"
            style={{ animationDelay: '0.2s', opacity: 0 }}
          >
            Express yourself at
          </p>
          <h1
            className="font-display text-6xl md:text-8xl lg:text-9xl text-brand-text leading-[0.92] mb-5 md:mb-6 animate-slide-up"
            style={{ animationDelay: '0.3s', opacity: 0 }}
          >
            Legend
            <br />
            <span className="text-brand-accent">Tattoo</span>
          </h1>
          <p
            className="text-brand-text-muted text-base md:text-lg mb-2 animate-fade-in"
            style={{ animationDelay: '0.5s', opacity: 0 }}
          >
            {SITE.shortDesc}, București. Est. {SITE.est}.
          </p>
          <p
            className="text-brand-text-muted/80 text-base md:text-lg mb-10 md:mb-12 max-w-lg animate-fade-in"
            style={{ animationDelay: '0.6s', opacity: 0 }}
          >
            Un studio premiat, dedicat tatuajului de calitate. Design custom, realism, blackwork și cover-up.
          </p>
          <div
            className="flex flex-wrap items-center gap-5 animate-slide-up"
            style={{ animationDelay: '0.7s', opacity: 0 }}
          >
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-7 py-4 bg-brand-accent text-brand-bg font-semibold text-base uppercase tracking-wider hover:bg-brand-accent-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg"
            >
              Programează-te
              <span aria-hidden>→</span>
            </Link>
            <Link
              href="/galerie"
              className="text-brand-text-muted hover:text-brand-accent text-base uppercase tracking-wider transition-colors"
            >
              Vezi galeria
            </Link>
          </div>
        </div>
      </div>

      {/* Scroll hint */}
      <div
        className="absolute left-5 md:left-8 bottom-8 flex flex-col items-center gap-2 text-brand-text-muted/70 text-xs uppercase tracking-widest animate-fade-in"
        style={{ animationDelay: '1s', opacity: 0 }}
        aria-hidden
      >
        <span>Scroll</span>
        <span className="block w-px h-8 bg-current" />
      </div>
    </section>
  );
}
