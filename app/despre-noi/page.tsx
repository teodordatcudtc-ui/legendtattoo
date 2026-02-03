import type { Metadata } from 'next';
import { SITE } from '@/lib/constants';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Despre noi',
  description: `Misiunea și echipa Legend Tattoo Bucharest. Salon de tatuaje din ${SITE.address}. Est. ${SITE.est}.`,
};

export default function DespreNoiPage() {
  return (
    <article className="pt-20 md:pt-24">
      {/* Hero section – asymmetric */}
      <section className="relative min-h-[50vh] flex items-end pb-16 md:pb-24 overflow-hidden">
        <div className="absolute inset-0 bg-brand-surface" />
        <div className="absolute top-0 right-0 w-[70%] h-[80%] bg-gradient-to-l from-brand-accent/10 to-transparent" />
        <div className="relative max-w-[1600px] mx-auto px-5 md:px-8 w-full">
          <div className="max-w-3xl">
            <p className="text-brand-text-muted text-xs uppercase tracking-[0.3em] mb-4">
              Despre noi
            </p>
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl text-brand-text leading-[0.95] mb-6">
              Misiune &<br />
              <span className="text-brand-accent">Viziune</span>
            </h1>
            <p className="text-brand-text-muted text-lg max-w-xl">
              Legend Tattoo nu este doar un studio – este un spațiu unde ideile devin artă pe piele.
            </p>
          </div>
        </div>
      </section>

      {/* Storytelling – visual rhythm break */}
      <section className="py-20 md:py-28 bg-brand-bg border-t border-brand-border">
        <div className="max-w-[1600px] mx-auto px-5 md:px-8">
          <div className="grid md:grid-cols-12 gap-12 md:gap-20">
            <div className="md:col-span-5 md:col-start-1">
              <div className="aspect-[3/4] max-w-md bg-brand-border/40 clip-paper relative">
                <div className="absolute inset-0 bg-gradient-to-b from-brand-accent/5 to-brand-surface" />
                <div className="absolute bottom-6 left-6 right-6">
                  <p className="font-display text-2xl text-brand-text">Est. {SITE.est}</p>
                  <p className="text-brand-text-muted text-sm mt-1">București</p>
                </div>
              </div>
            </div>
            <div className="md:col-span-6 md:col-end-12 flex flex-col justify-center">
              <h2 className="font-display text-3xl md:text-4xl text-brand-text mb-6">
                De ce Legend?
              </h2>
              <p className="text-brand-text-muted text-lg leading-relaxed mb-6">
                Am deschis Legend Tattoo cu o singură idee: fiecare client merită un design unic și o experiență la înălțime. Nu folosim cataloage – lucrăm din schițe, referințe și conversații reale.
              </p>
              <p className="text-brand-text-muted text-lg leading-relaxed mb-8">
                Echipa noastră combină experiența în realism, blackwork, cover-up și linii fine. Indiferent de dimensiune sau stil, prioritățile rămân: igienă, transparență și rezultat memorabil.
              </p>
              <Link
                href="/servicii"
                className="inline-flex items-center gap-2 text-brand-accent hover:text-brand-accent-hover font-semibold text-sm uppercase tracking-wider transition-colors"
              >
                Serviciile noastre
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Values – different visual identity */}
      <section className="py-20 md:py-28 bg-brand-surface border-t border-brand-border">
        <div className="max-w-[1600px] mx-auto px-5 md:px-8">
          <h2 className="font-display text-3xl md:text-4xl text-brand-text mb-12 md:mb-16 text-center md:text-left">
            Ce ne definește
          </h2>
          <div className="grid md:grid-cols-3 gap-10 md:gap-12">
            <div className="border-l-2 border-brand-accent pl-6">
              <h3 className="font-display text-xl text-brand-text mb-2">Calitate</h3>
              <p className="text-brand-text-muted text-sm leading-relaxed">
                Materiale premium, igienă strictă și tehnici adaptate tipului de piele și design.
              </p>
            </div>
            <div className="border-l-2 border-brand-accent pl-6">
              <h3 className="font-display text-xl text-brand-text mb-2">Transparență</h3>
              <p className="text-brand-text-muted text-sm leading-relaxed">
                Prețuri clare, estimări realiste și comunicare deschisă în fiecare etapă.
              </p>
            </div>
            <div className="border-l-2 border-brand-accent pl-6">
              <h3 className="font-display text-xl text-brand-text mb-2">Identitate</h3>
              <p className="text-brand-text-muted text-sm leading-relaxed">
                Fiecare tatuaj este personal – nu copiem, creăm împreună cu tine.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-brand-bg border-t border-brand-border">
        <div className="max-w-[1600px] mx-auto px-5 md:px-8 text-center">
          <p className="text-brand-text-muted text-lg mb-6">
            Vrei să ne cunoști mai bine? Treci pe la studio sau scrie-ne.
          </p>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand-accent text-brand-bg font-semibold text-sm uppercase tracking-wider hover:bg-brand-accent-hover transition-colors"
          >
            Contact
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </article>
  );
}
