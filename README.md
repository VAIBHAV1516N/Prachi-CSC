# Prachi Online Services — Static Website

Official informational website for **Prachi Online Services (प्राची ऑनलाईन सर्व्हिसेस)**, Main Road, Ghodgaon, Tal. Chopda, Dist. Jalgaon, Maharashtra — 425108.

## Features

- **Bilingual UI (English / मराठी):** Instant toggle across navigation, hero, services, checklists, and contact details.
- **Interactive Service Directory & Document Checklists:** Search and filter across Govt Certificates (Aaple Sarkar), Jobs & Exams, MahaDBT & Farmer Schemes, SBI Customer Service Point Banking, Business Licences, and Travel/Bills/Print. Clicking any card opens an interactive document checklist and pre-filled WhatsApp enquiry link.
- **SBI Customer Service Point (CSP) Highlight:** Displays official Ghodgaon CSP details (`CSP Code: 16376884`, `Link Branch: Lasur 08718`, `CSP Mobile: 7517603051`).
- **Tactile Motion & React Bits Components:** Custom `BlurText`, `ShinyText`, `DecryptedText`, `SpotlightCard`, `TiltedCard`, `Magnet`, `ClickSpark`, and interactive `DotGrid`.
- **Google Maps Location & Direct Contact:** Embedded Google Maps pin for Prachi Online Services, copyable Plus Code (`64P6+J6 Ghodgaon, Maharashtra`), and direct WhatsApp/Call links.

## Local Development & Static Build

```bash
npm install
npm run dev      # Start local dev server
npm run build    # Build production static files into dist/
npm run preview  # Preview the built static site locally
```

## Updating Shop Info or Services

- Edit contact details, hours note, or SBI CSP info in `src/data/shopInfo.ts`.
- Add or update services and document checklists in `src/data/services.ts`.

The generated `dist/` folder is 100% static HTML/CSS/JS and can be deployed directly to Netlify, Vercel, Cloudflare Pages, or GitHub Pages.
