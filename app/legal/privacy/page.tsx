import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Politica de confidențialitate',
  description: 'Politica de confidențialitate Legend Tattoo Bucharest.',
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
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
          Politica de confidențialitate
        </h1>
        <p className="text-brand-text-muted text-sm mb-6">
          Ultima actualizare: {new Date().toLocaleDateString('ro-RO')}
        </p>
        <div className="prose prose-invert prose-brand max-w-none text-brand-text-muted text-sm leading-relaxed space-y-6">
          <section>
            <h2 className="font-display text-xl text-brand-text mt-8 mb-4">1. Operatorul de date</h2>
            <p>
              Legend Tattoo Bucharest („noi”, „studio”) este operatorul datelor cu caracter personal colectate prin site și formularul de contact. Adresa: Strada Nerva Traian 27, 031044 București.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-brand-text mt-8 mb-4">2. Date colectate</h2>
            <p>
              Colectăm doar datele pe care le furnizezi voluntar: nume, email, telefon, mesaj (conținutul formularului de contact). Nu colectăm date prin cookie-uri de profil, doar cele strict necesare pentru funcționarea site-ului (ex. preferințe tehnice), în măsura în care sunt folosite.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-brand-text mt-8 mb-4">3. Scopul prelucrării</h2>
            <p>
              Prelucrăm datele pentru a răspunde la solicitările tale (programări, întrebări) și pentru a oferi serviciile noastre. Nu folosim datele pentru marketing automat fără consimțământ explicit.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-brand-text mt-8 mb-4">4. Drepturile tale</h2>
            <p>
              În conformitate cu GDPR, ai dreptul la acces, rectificare, ștergere („dreptul de a fi uitat”), restricționare și portabilitate a datelor, precum și dreptul de a te opune prelucrării. Pentru exercitarea acestor drepturi, contactează-ne la datele de contact afișate pe site.
            </p>
          </section>
          <section>
            <h2 className="font-display text-xl text-brand-text mt-8 mb-4">5. Modificări</h2>
            <p>
              Ne rezervăm dreptul de a actualiza această politică. Modificările vor fi publicate pe această pagină, cu data actualizării.
            </p>
          </section>
        </div>
        <div className="mt-12 pt-8 border-t border-brand-border">
          <Link href="/legal/terms" className="text-brand-accent hover:text-brand-accent-hover text-sm uppercase tracking-wider">
            Termeni și condiții
          </Link>
        </div>
      </div>
    </article>
  );
}
