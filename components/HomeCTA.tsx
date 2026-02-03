import Link from 'next/link';

export function HomeCTA() {
  return (
    <section
      className="relative py-24 md:py-32 bg-brand-bg border-t border-brand-border"
      aria-labelledby="cta-heading"
    >
      <div className="max-w-[1600px] mx-auto px-5 md:px-8">
        <div className="max-w-2xl">
          <h2 id="cta-heading" className="font-display text-4xl md:text-5xl text-brand-text mb-4">
            Gata să începi?
          </h2>
          <p className="text-brand-text-muted text-lg mb-8">
            Programează o consultație sau trimite-ne ideea ta. Răspundem rapid.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand-accent text-brand-bg font-semibold text-sm uppercase tracking-wider hover:bg-brand-accent-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg"
            >
              Contact
              <span aria-hidden>→</span>
            </Link>
            <a
              href="tel:0740140478"
              className="inline-flex items-center gap-2 px-6 py-3.5 border border-brand-border text-brand-text hover:border-brand-accent hover:text-brand-accent transition-colors text-sm uppercase tracking-wider"
            >
              +40 740 140 478
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
