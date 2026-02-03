# Legend Tattoo Bucharest – Site web

Site multi-pagină Next.js (App Router) pentru **Legend Tattoo Bucharest**, salon de tatuaje, București. Design anti-template, asimetric, premium.

---

## Stack & arhitectură

- **Framework:** Next.js 14 (App Router)
- **Limbaj:** TypeScript
- **Stilizare:** Tailwind CSS
- **Fonturi:** Cinzel Decorative (titluri), DM Sans (body)

**De ce App Router:** layout-uri nested, metadata per pagină, RSC pentru SEO și performanță, `generateStaticParams` pentru paginile de servicii.

**Structură pagini (URL-uri reale, fără anchor scrolling):**

| Pagină        | URL              |
|---------------|------------------|
| Acasă         | `/`              |
| Despre noi    | `/despre-noi`    |
| Servicii      | `/servicii`      |
| Serviciu      | `/servicii/[slug]` |
| Galerie       | `/galerie`       |
| Contact       | `/contact`       |
| Confidențialitate | `/legal/privacy` |
| Termeni       | `/legal/terms`   |
| Sitemap       | `/sitemap.xml`   |
| Robots        | `/robots.txt`    |

---

## Comenzi (copy–paste)

```bash
# 1. Instalare dependențe
npm install

# 2. Pornire server de dezvoltare
npm run dev

# 3. Build pentru producție
npm run build

# 4. Pornire server producție (după build)
npm start

# 5. Lint
npm run lint
```

După `npm run dev`, deschide [http://localhost:3000](http://localhost:3000).

---

## TO-DO list – verificare post-generare

- [ ] **Dependențe:** Rulează `npm install` și verifică că nu există erori.
- [ ] **Dev:** Rulează `npm run dev` și deschide `http://localhost:3000`. Verifică că toate paginile se încarcă.
- [ ] **Navigare:** Click pe fiecare link din header/footer și confirmă că se deschid paginile corecte (același tab).
- [ ] **Pagini:** Verifică: Acasă, Despre noi, Servicii, fiecare serviciu (`/servicii/tatuaje-custom`, etc.), Galerie, Contact, Legal (Privacy, Terms).
- [ ] **SEO:** Verifică `/sitemap.xml` și `/robots.txt` în browser.
- [ ] **Contact:** Completează formularul de contact și verifică validarea (câmpuri obligatorii) și mesajul de succes (simulat).
- [ ] **Accesibilitate:** Testează navigarea cu tastatura (Tab, Enter). Verifică că focus-ul vizibil este clar (outline accent).
- [ ] **Mobil:** Verifică meniul hamburger și layout-ul pe ecran mic.
- [ ] **Imagini:** Adaugă în `public/`: `hero-bg.jpg` (fundal hero), `intro-image.jpg` (secțiunea „Mai mult decât un tatuaj”), și în `public/artists/`: `alex.jpg`, `daniel.jpg`, `iulian.jpg`, `ioana.jpg`, `robert.jpg` (poze artiști). Poți folosi și .webp / .png (actualizează calea în cod dacă e cazul).
- [ ] **Conținut:** Înlocuiește imaginile placeholder din Galerie cu poze reale (studio/portofoliu). Opțional: adaugă logo-ul de branding în `public/` și referențiază-l în Header/Hero.
- [ ] **Formular contact:** Conectează formularul la un backend (API route, Formspree, etc.) pentru a trimite efectiv emailuri.
- [ ] **Domeniu:** Setează `NEXT_PUBLIC_SITE_URL` la URL-ul real (ex. `https://legendtattoo.ro`) înainte de deploy pentru sitemap/robots corecte.

---

## Design

- **Paletă:** fundal #0a0a0a, accent principal #c9a227 (auriu), text #fafafa, text secundar #a1a1a1.
- **Hero:** element dominant (zonă dreapta), layout asimetric, straturi (text + forme floating), CTA „Programează-te”.
- **Secțiuni:** identitate vizuală proprie (alternanță bg surface/bg, clip-path, grile diferite), contrast clar între secțiuni.

---

## Imagini (public/)

| Fișier | Unde apare |
|--------|------------|
| `hero-bg.jpg` | Fundal hero (pagina principală) |
| `intro-image.jpg` | Secțiunea „Mai mult decât un tatuaj” |
| `artists/alex.jpg`, `artists/daniel.jpg`, `artists/iulian.jpg`, `artists/ioana.jpg`, `artists/robert.jpg` | Secțiunea „Artiștii noștri” |
| **`gallery/1.jpg` … `gallery/12.jpg`** | **Galerie** (homepage + pagina Galerie) |

**Galerie – unde și cum le numești:**
- **Locație:** `public/gallery/`
- **Nume:** `1.jpg`, `2.jpg`, `3.jpg`, … `12.jpg` (poți folosi și `.webp` / `.png` – atunci schimbă extensia în cod în `GalleryImage` / `lib/constants` dacă e cazul).
- **Homepage:** folosește imaginile **1–6** (rând 1: 1, 2 = 16:9; rând 2: 3, 4, 5, 6 = 1:1).
- **Pagina Galerie:** folosește toate **1–12** (rând 1: 1–4 = 16:9; rând 2: 5–8 = 1:1; rând 3: 9–12 = 3:4 portrait).

Dacă o imagine lipsește, hero și intro arată gradient/fundal închis; pentru artiști se afișează inițiala; pentru galerie apare un placeholder cu numărul imaginii.

## Fișiere importante

- `app/layout.tsx` – layout root, fonturi, metadata globală
- `app/page.tsx` – Home (Hero + intro + artiști + galerie + CTA)
- `app/contact/page.tsx` – formular validat + date + hartă Google Maps
- `lib/constants.ts` – date business, artiști (Alex, Daniel, Iulian, Ioana, Robert), servicii
- `components/Header.tsx`, `Footer.tsx`, `Hero.tsx`, `HomeArtists.tsx` – UI comune

Toate linkurile sunt interne (același tab), fără navigare doar prin anchor. Instagram și harta se deschid conform setărilor (Instagram în tab nou).
