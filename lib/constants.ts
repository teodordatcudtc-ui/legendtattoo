export const SITE = {
  name: 'Legend Tattoo Bucharest',
  shortDesc: 'Salon de tatuaje',
  phone: '0740140478',
  phoneDisplay: '+40 740 140 478',
  address: 'Strada Nerva Traian 27, 031044 București',
  instagram: 'https://www.instagram.com/legend_tattoo_bucharest?igsh=Z3kxdTFpOGJjcGZ4&utm_source=qr',
  googleMapsEmbed:
    'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2849.689675374316!2d26.114975299999998!3d44.419013299999996!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40b1fffbec974ee7%3A0xd89e422a0720dd1!2sLegend%20Tattoo%20Bucharest!5e0!3m2!1sen!2sro!4v1770143863967!5m2!1sen!2sro',
  est: '2021',
} as const;

export const NAV = [
  { href: '/', label: 'Acasă' },
  { href: '/despre-noi', label: 'Despre noi' },
  { href: '/servicii', label: 'Servicii' },
  { href: '/galerie', label: 'Galerie' },
  { href: '/contact', label: 'Contact' },
] as const;

/** Galerie: adaugă în public/gallery/ fișierele 1.jpg … 12.jpg (homepage folosește 1–6, pagina Galerie 1–12) */
export const GALLERY_IMAGE_IDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12] as const;

/** Poze: public/hero-bg.jpg, public/intro-image.jpg, public/artists/{nume}.jpg */
export const ARTISTS = [
  { name: 'Alex', slug: 'alex' },
  { name: 'Daniel', slug: 'daniel' },
  { name: 'Iulian', slug: 'iulian' },
  { name: 'Ioana', slug: 'ioana' },
  { name: 'Robert', slug: 'robert' },
] as const;

export const SERVICES = [
  { slug: 'tatuaje-custom', title: 'Tatuaje custom', short: 'Design unic, adaptat pielii și viziunii tale.' },
  { slug: 'cover-up', title: 'Cover-up', short: 'Transformăm tatuajele vechi în lucrări noi, coerente.' },
  { slug: 'realism', title: 'Realism', short: 'Detalii fotorealiste și umbră perfectă.' },
  { slug: 'blackwork', title: 'Blackwork', short: 'Contrast puternic, linii clare, impact vizual.' },
  { slug: 'minimal', title: 'Minimal & fineline', short: 'Linii subțiri, ideale pentru primul tatuaj.' },
] as const;
