import Link from 'next/link';
import { NAV, SITE } from '@/lib/constants';

export function Footer() {
  return (
    <footer
      className="bg-brand-surface border-t border-brand-border mt-auto"
      role="contentinfo"
    >
      <div className="max-w-[1600px] mx-auto px-5 md:px-8 py-12 md:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 md:gap-8">
          <div className="md:col-span-5">
            <Link href="/" className="font-display text-2xl text-brand-text block mb-4">
              Legend Tattoo
            </Link>
            <p className="text-brand-text-muted text-sm max-w-xs mb-4">
              {SITE.shortDesc}. București, est. {SITE.est}.
            </p>
            <a
              href={SITE.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-brand-accent hover:text-brand-accent-hover text-sm uppercase tracking-wider"
            >
              Instagram
            </a>
          </div>
          <nav
            className="md:col-span-4"
            aria-label="Linkuri footer"
          >
            <p className="text-brand-text-muted text-xs uppercase tracking-widest mb-4">
              Navigare
            </p>
            <ul className="space-y-2">
              {NAV.map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="text-brand-text-muted hover:text-brand-accent text-sm transition-colors"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="text-brand-text-muted text-xs uppercase tracking-widest mb-4">
              Contact
            </p>
            <p className="text-brand-text text-sm">{SITE.address}</p>
            <a
              href={`tel:${SITE.phone}`}
              className="text-brand-accent hover:text-brand-accent-hover text-sm mt-2 block"
            >
              {SITE.phoneDisplay}
            </a>
          </div>
        </div>
        <div className="mt-12 pt-8 border-t border-brand-border flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-brand-muted text-xs">
            © {new Date().getFullYear()} Legend Tattoo Bucharest. Toate drepturile rezervate.
          </p>
          <div className="flex gap-6">
            <Link href="/legal/privacy" className="text-brand-muted hover:text-brand-text-muted text-xs">
              Confidențialitate
            </Link>
            <Link href="/legal/terms" className="text-brand-muted hover:text-brand-text-muted text-xs">
              Termeni
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
