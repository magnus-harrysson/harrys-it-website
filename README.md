# Harrys IT - Modern Official Website

Detta repository innehåller den helt nyombyggda, moderna webbplatsen för **Harrys IT Aktiebolag** ([harrys-it.com](https://harrys-it.com)).

## ✨ Egenskaper & Design

- **Modern Dark Tech Estetik**: Byggd med mörkt färgtema, glassmorphism-kort, mjuka mikro-animationer och typografi med Google Fonts (`Outfit` & `Inter`).
- **Ren & Blixtsnabb**: Ingen tung extern beroende-overhead. Byggd med ren HTML5, CSS3 (CSS Custom Properties) och Vanilla JS.
- **Fullt Responsiv**: Anpassad för alla skärmstorlekar (mobil, surfplatta och stationär dator).
- **SEO & Tillgänglighet**: Semantisk HTML5, Open Graph-metadaggar och tillgängliga kontraster.

## 📁 Struktur

- `public/` — Allt som publiceras på webbplatsen.
  - `index.html` — Huvuddokument med semantisk struktur och sektioner.
  - `styles.css` — Designsystem, variabler, layout och mikro-animationer.
  - `script.js` — Mobilmeny, kopieringsfunktion för e-post och scroll-animationer.
  - `_headers` — HTTP-headers som Cloudflare skickar med.
- `cloudflare.config.ts` — Cloudflare-konfiguration (Worker med statiska filer).

## 🚀 Förhandsgranskning & Publicering

### Lokal förhandsgranskning

```bash
npm run dev
```

Sedan besöker du `http://localhost:8080` i din webbläsare.

### Publicering

Webbplatsen ligger på Cloudflare Workers (Static Assets).

```bash
npm ci
npx cf auth login
npm run deploy
```

Kör `npm run deploy -- --dry-run` för att kontrollera utan att publicera.
