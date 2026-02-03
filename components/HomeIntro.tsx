import Link from 'next/link';

export function HomeIntro() {
  return (
    <section
      className="relative py-24 md:py-32 overflow-hidden"
      aria-labelledby="intro-heading"
    >
      <div className="absolute inset-0 bg-brand-surface/50" />
      <div className="absolute top-0 right-0 w-[60%] h-full bg-gradient-to-l from-brand-accent/5 to-transparent" />
      <div className="relative max-w-[1600px] mx-auto px-5 md:px-8">
        <div className="grid md:grid-cols-12 gap-12 md:gap-16 items-center">
          <div className="md:col-span-7 md:col-start-2">
            <h2
              id="intro-heading"
              className="font-display text-4xl md:text-5xl lg:text-6xl text-brand-text mb-6"
            >
              Mai mult decât un tatuaj
            </h2>
            <p className="text-brand-text-muted text-lg md:text-xl max-w-xl mb-6 leading-relaxed">
              Fiecare lucrare este unică. Lucrăm împreună cu tine pentru a transforma ideea în artă pe piele – de la schiță la finisaj.
            </p>
            <Link
              href="/despre-noi"
              className="inline-flex items-center gap-2 text-brand-accent hover:text-brand-accent-hover font-semibold text-sm uppercase tracking-wider transition-colors"
            >
              Despre noi
              <span aria-hidden>→</span>
            </Link>
          </div>
          <div className="md:col-span-4 md:col-end-12">
            {/* Adaugă public/intro-image.jpg (sau .webp / .png) – dacă lipsește, rămâne fundalul închis */}
            <div
              className="aspect-[4/3] max-w-md relative overflow-hidden clip-torn bg-brand-surface border border-brand-accent/20 rounded-sm bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: 'url(/intro-image.jpg)' }}
            >
              <div className="absolute inset-0 bg-gradient-to-t from-transparent via-transparent to-brand-surface/80" />
              <p className="absolute bottom-4 left-4 right-4 text-brand-text-muted text-sm z-10">
                Studio · Nerva Traian 27
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
