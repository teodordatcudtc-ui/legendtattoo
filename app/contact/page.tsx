'use client';

import { useState } from 'react';
import { SITE } from '@/lib/constants';
import type { Metadata } from 'next';

export default function ContactPage() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'ok' | 'error'>('idle');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    /* Client-side validation */
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setStatus('error');
      return;
    }
    /* Simulate submit – replace with real API / form service */
    await new Promise((r) => setTimeout(r, 800));
    setStatus('ok');
    setFormData({ name: '', email: '', phone: '', message: '' });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <article className="pt-20 md:pt-24">
      {/* Hero */}
      <section className="relative py-16 md:py-24 overflow-hidden">
        <div className="absolute inset-0 bg-brand-surface" />
        <div className="absolute top-0 left-0 w-[50%] h-full bg-gradient-to-r from-brand-accent/10 to-transparent" />
        <div className="relative max-w-[1600px] mx-auto px-5 md:px-8">
          <p className="text-brand-text-muted text-xs uppercase tracking-[0.3em] mb-4">
            Contact
          </p>
          <h1 className="font-display text-5xl md:text-6xl lg:text-7xl text-brand-text leading-[0.95] max-w-2xl">
            Programează-te
          </h1>
          <p className="text-brand-text-muted text-lg mt-6 max-w-xl">
            Completează formularul sau sună-ne direct. Răspundem în 24h.
          </p>
        </div>
      </section>

      {/* Form + Map + Info – asymmetric layout */}
      <section className="py-12 md:py-20 bg-brand-bg border-t border-brand-border">
        <div className="max-w-[1600px] mx-auto px-5 md:px-8">
          <div className="grid md:grid-cols-12 gap-12 md:gap-16">
            <div className="md:col-span-6 md:col-start-1">
              <form
                onSubmit={handleSubmit}
                className="space-y-6"
                noValidate
                aria-label="Formular contact"
              >
                <div>
                  <label htmlFor="contact-name" className="block text-brand-text-muted text-sm uppercase tracking-wider mb-2">
                    Nume *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-brand-surface border border-brand-border text-brand-text placeholder-brand-muted focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-accent transition-colors"
                    placeholder="Numele tău"
                    autoComplete="name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-brand-text-muted text-sm uppercase tracking-wider mb-2">
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-brand-surface border border-brand-border text-brand-text placeholder-brand-muted focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-accent transition-colors"
                    placeholder="email@exemplu.ro"
                    autoComplete="email"
                  />
                </div>
                <div>
                  <label htmlFor="contact-phone" className="block text-brand-text-muted text-sm uppercase tracking-wider mb-2">
                    Telefon
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-brand-surface border border-brand-border text-brand-text placeholder-brand-muted focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-accent transition-colors"
                    placeholder="07xx xxx xxx"
                    autoComplete="tel"
                  />
                </div>
                <div>
                  <label htmlFor="contact-message" className="block text-brand-text-muted text-sm uppercase tracking-wider mb-2">
                    Mesaj *
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-brand-surface border border-brand-border text-brand-text placeholder-brand-muted focus:border-brand-accent focus:outline-none focus:ring-1 focus:ring-brand-accent transition-colors resize-y min-h-[120px]"
                    placeholder="Descrie ideea sau întrebările tale..."
                  />
                </div>
                {status === 'error' && (
                  <p className="text-red-400 text-sm" role="alert">
                    Te rugăm să completezi câmpurile obligatorii (Nume, Email, Mesaj).
                  </p>
                )}
                {status === 'ok' && (
                  <p className="text-brand-accent text-sm" role="status">
                    Mesajul a fost trimis. Te contactăm în curând.
                  </p>
                )}
                <button
                  type="submit"
                  disabled={status === 'sending'}
                  className="inline-flex items-center gap-2 px-6 py-3.5 bg-brand-accent text-brand-bg font-semibold text-sm uppercase tracking-wider hover:bg-brand-accent-hover disabled:opacity-60 transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-accent focus-visible:ring-offset-2 focus-visible:ring-offset-brand-bg"
                >
                  {status === 'sending' ? 'Se trimite...' : 'Trimite'}
                  <span aria-hidden>→</span>
                </button>
              </form>
            </div>
            <div className="md:col-span-6 md:col-end-13 space-y-8">
              <div>
                <h2 className="font-display text-xl text-brand-text mb-4">
                  Adresă & program
                </h2>
                <p className="text-brand-text-muted text-sm leading-relaxed mb-2">
                  {SITE.address}
                </p>
                <a
                  href={`tel:${SITE.phone}`}
                  className="text-brand-accent hover:text-brand-accent-hover text-sm"
                >
                  {SITE.phoneDisplay}
                </a>
              </div>
              <div className="aspect-[4/3] min-h-[280px] bg-brand-border/40 overflow-hidden rounded-sm border border-brand-border">
                <iframe
                  src={SITE.googleMapsEmbed}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Legend Tattoo Bucharest pe Google Maps"
                  className="w-full h-full min-h-[280px]"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </article>
  );
}
