import type { Metadata } from 'next';
import Link from 'next/link';
import { SERVICES, SITE } from '@/lib/constants';

export const metadata: Metadata = {
  title: 'Servicii',
  description: `Servicii Legend Tattoo Bucharest: tatuaje custom, cover-up, realism, blackwork, minimal. ${SITE.address}.`,
};

export default function ServiciiPage() {
  return (
    <article className="pt-20 md:pt-24">
      {/* Hero – asymmetric */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div className="absolute inset-0 bg-brand-surface" />
        <div className="absolute bottom-0 left-0 w-[50%] h-[60%] bg-brand-accent/5" />
        <div className="relative max-w-[1600px] mx-auto px-5 md:px-8">
          <p className="text-brand-text-muted text-xs uppercase tracking-[0.3em] mb-4">
            Servicii
          </p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-brand-text leading-[0.95] max-w-2xl">
            Ce oferim
          </h1>
          <p className="text-brand-text-muted text-lg mt-6 max-w-xl">
            De la design custom la cover-up și realism – fiecare proiect este tratat individual.
          </p>
        </div>
      </section>

      {/* List – non-classic grid: staggered / overlapping feel */}
      <section className="py-12 md:py-20 bg-brand-bg border-t border-brand-border" aria-label="Lista servicii">
        <div className="max-w-[1600px] mx-auto px-5 md:px-8">
          <ul className="space-y-0">
            {SERVICES.map((service, i) => (
              <li key={service.slug}>
                <Link
                  href={`/servicii/${service.slug}`}
                  className="group block py-8 md:py-10 border-b border-brand-border last:border-0 hover:bg-brand-surface/50 transition-colors"
                >
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div className="flex items-baseline gap-4 md:gap-8">
                      <span className="text-brand-text-muted/60 text-sm font-mono tabular-nums w-8">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <h2 className="font-display text-2xl md:text-3xl text-brand-text group-hover:text-brand-accent transition-colors">
                        {service.title}
                      </h2>
                    </div>
                    <p className="text-brand-text-muted text-sm md:text-base max-w-md md:max-w-sm md:ml-auto">
                      {service.short}
                    </p>
                    <span className="text-brand-accent text-sm uppercase tracking-wider opacity-0 group-hover:opacity-100 transition-opacity md:ml-4">
                      Detalii →
                    </span>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 md:py-24 bg-brand-surface border-t border-brand-border">
        <div className="max-w-[1600px] mx-auto px-5 md:px-8 text-center">
          <p className="text-brand-text-muted text-lg mb-6">
            Nu ești sigur ce stil ți se potrivește? Discutăm la o consultație.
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
