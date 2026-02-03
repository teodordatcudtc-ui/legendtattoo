'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { NAV, SITE } from '@/lib/constants';

export function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header
      className="fixed top-0 left-0 right-0 z-50 bg-brand-bg/90 backdrop-blur-md border-b border-brand-border/50"
      role="banner"
    >
      <div className="max-w-[1600px] mx-auto px-5 md:px-8 flex items-center justify-between h-16 md:h-20">
        <Link
          href="/"
          className="font-display text-xl md:text-2xl text-brand-text tracking-wide hover:text-brand-accent transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg"
          aria-label="Legend Tattoo Bucharest – Acasă"
        >
          Legend Tattoo
        </Link>

        <nav
          className="hidden md:flex items-center gap-8"
          aria-label="Navigare principală"
        >
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={`text-sm uppercase tracking-widest transition-colors hover:text-brand-accent ${
                pathname === href ? 'text-brand-accent' : 'text-brand-text-muted'
              }`}
            >
              {label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-6">
          <a
            href={`tel:${SITE.phone}`}
            className="text-sm text-brand-text-muted hover:text-brand-accent transition-colors"
          >
            {SITE.phoneDisplay}
          </a>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-brand-accent text-brand-bg font-semibold text-sm uppercase tracking-wider hover:bg-brand-accent-hover transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg"
          >
            Programare
          </Link>
        </div>

        <button
          type="button"
          className="md:hidden p-2 text-brand-text aria-expanded={menuOpen}"
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Închide meniul' : 'Deschide meniul'}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="block w-6 h-0.5 bg-current mb-1.5" />
          <span className="block w-6 h-0.5 bg-current mb-1.5" />
          <span className="block w-6 h-0.5 bg-current" />
        </button>
      </div>

      <div
        id="mobile-menu"
        className={`md:hidden border-t border-brand-border bg-brand-surface ${
          menuOpen ? 'block' : 'hidden'
        }`}
        role="dialog"
        aria-label="Meniul mobil"
      >
        <nav className="flex flex-col py-4 px-5" aria-label="Navigare mobilă">
          {NAV.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="py-3 text-brand-text hover:text-brand-accent border-b border-brand-border/50 last:border-0"
              onClick={() => setMenuOpen(false)}
            >
              {label}
            </Link>
          ))}
          <a href={`tel:${SITE.phone}`} className="py-3 text-brand-accent">
            {SITE.phoneDisplay}
          </a>
          <Link
            href="/contact"
            className="mt-2 py-3 text-center bg-brand-accent text-brand-bg font-semibold"
            onClick={() => setMenuOpen(false)}
          >
            Programare
          </Link>
        </nav>
      </div>
    </header>
  );
}
