import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { SERVICES, SITE } from '@/lib/constants';

type Props = { params: Promise<{ slug: string }> };

const slugs = SERVICES.map((s) => s.slug);

export async function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) return { title: 'Serviciu' };
  return {
    title: service.title,
    description: `${service.short} Legend Tattoo Bucharest. ${SITE.address}.`,
  };
}

export default async function ServiciuPage({ params }: Props) {
  const { slug } = await params;
  const service = SERVICES.find((s) => s.slug === slug);
  if (!service) notFound();

  return (
    <article className="pt-20 md:pt-24">
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-brand-surface" />
        <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-l from-brand-accent/10 to-transparent" />
        <div className="relative max-w-[1600px] mx-auto px-5 md:px-8">
          <Link
            href="/servicii"
            className="inline-block text-brand-text-muted hover:text-brand-accent text-sm uppercase tracking-wider mb-8 transition-colors"
          >
            ← Servicii
          </Link>
          <h1 className="font-display text-4xl md:text-6xl lg:text-7xl text-brand-text leading-[0.95] mb-6">
            {service.title}
          </h1>
          <p className="text-brand-text-muted text-lg max-w-2xl">
            {service.short}
          </p>
        </div>
      </section>

      <section className="py-16 md:py-24 bg-brand-bg border-t border-brand-border">
        <div className="max-w-[1600px] mx-auto px-5 md:px-8">
          <div className="grid md:grid-cols-12 gap-12 md:gap-16">
            <div className="md:col-span-7">
              <div className="aspect-[4/3] max-w-xl bg-brand-border/30 clip-paper relative">
                <div className="absolute inset-0 bg-gradient-to-br from-brand-accent/10 to-brand-surface" />
                <p className="absolute bottom-6 left-6 text-brand-text-muted text-sm">
                  {service.title} · Legend Tattoo
                </p>
              </div>
            </div>
            <div className="md:col-span-5 flex flex-col justify-center">
              <h2 className="font-display text-2xl text-brand-text mb-4">
                Ce include
              </h2>
              <p className="text-brand-text-muted text-base leading-relaxed mb-6">
                Fiecare proiect începe cu o discuție despre ideea ta, locația pe corp și preferințele de stil. Oferim consultație, schiță (unde e cazul) și programare flexibilă. Toate materialele sunt de calitate profesională și igiena este prioritară.
              </p>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand-accent text-brand-bg font-semibold text-sm uppercase tracking-wider hover:bg-brand-accent-hover transition-colors w-fit"
              >
                Programează-te
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 bg-brand-surface border-t border-brand-border">
        <div className="max-w-[1600px] mx-auto px-5 md:px-8">
          <Link
            href="/servicii"
            className="text-brand-text-muted hover:text-brand-accent text-sm uppercase tracking-wider transition-colors"
          >
            ← Toate serviciile
          </Link>
        </div>
      </section>
    </article>
  );
}
