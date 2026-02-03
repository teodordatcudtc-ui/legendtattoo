import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Termeni și condiții',
  description: 'Termeni și condiții de utilizare Legend Tattoo Bucharest.',
  robots: { index: true, follow: true },
};

export default function TermsPage() {
  return (
    <article className="pt-20 md:pt-24 pb-20 md:pb-24">
      <div className="max-w-[720px] mx-auto px-5 md:px-8">
        <Link
          href="/"
          className="inline-block text-brand-text-muted hover:text-brand-accent text-sm uppercase tracking-wider mb-8 transition-colors"
        >
          ← Acasă
        </Link>
        <h1 className="font-display text-4xl md:text-5xl text-brand-text mb-8">
          Termeni și condiții
        </h1>
        <p className="text-brand-text-muted text-sm mb-6">
          Ultima actualizare: {new Date().toLocaleDateString('ro-RO')}
        </p>
        <div className="prose prose-invert prose-brand max-w-none text-brand-text-muted text-sm leading-relaxed space-y-6">
          <section>
            <h2 className="font-display text-xl text-brand-text mt-8 mb-4">1. Acceptarea termenilor</h2>
            <p>
              Accesând și folosind site-ul Legend Tattoo Bucharest („site”), accepti acești termeni și condiții. Dacă nu ești de acord, te rugăm să nu folosești site-ul.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-brand-text mt-8 mb-4">2. Serviciile</h2>
            <p>
              Site-ul prezintă informații despre Legend Tattoo Bucharest și permite programări/contact prin formular sau telefon. Serviciile efective (tatuaj, consultații) sunt reglementate separat, la studio, în funcție de disponibilitate și acordul părților.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-brand-text mt-8 mb-4">3. Conținut și drepturi de autor</h2>
            <p>
              Textele, imaginile și designul site-ului sunt protejate de drepturile de autor și aparțin Legend Tattoo Bucharest sau partenerilor săi. Nu este permisă copierea, redistribuirea sau utilizarea comercială fără acord scris.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-brand-text mt-8 mb-4">4. Limitarea răspunderii</h2>
            <p>
              Site-ul este furnizat „ca atare”. Nu garantăm că va fi neîntrerupt sau lipsit de erori. Nu suntem răspundători pentru daune indirecte rezultate din utilizarea site-ului.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-brand-text mt-8 mb-4">5. Legături externe</h2>
            <p>
              Site-ul poate conține linkuri către site-uri terțe (ex. Instagram, Google Maps). Nu controlăm conținutul acestora și nu suntem răspundători pentru politicile sau practicile lor.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-brand-text mt-8 mb-4">6. Modificări</h2>
            <p>
              Ne rezervăm dreptul de a modifica acești termeni. Modificările vor fi publicate pe această pagină. Utilizarea continuată a site-ului după publicare constituie acceptarea noilor termeni.
            </p>
          </section>
        </div>
        <div className="mt-12 pt-8 border-t border-brand-border">
          <Link href="/legal/privacy" className="text-brand-accent hover:text-brand-accent-hover text-sm uppercase tracking-wider">
            Politica de confidențialitate
          </Link>
        </div>
      </div>
    </article>
  );
}
