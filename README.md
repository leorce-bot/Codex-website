# PAURAK Next.js Homepage

English B2B homepage prototype for PAURAK smart card materials and card production solutions.

## Implemented

- Next.js App Router + TypeScript + Tailwind CSS project structure.
- Homepage sections: header, hero, product categories, advantages, applications, factory quality preview, founder trust, FAQ, inquiry form and footer.
- Local assets copied into `public/assets`:
  - `paurak-logo.png`
  - `harvey-liu.jpg`
  - `paurak-product-catalog.pdf`
- SEO metadata and JSON-LD for Organization, WebSite, product category list and FAQPage.
- Inquiry form fields for name, email, country, product requirement and message.
- WhatsApp floating contact button and catalog download links.

## Run Locally

Install dependencies and start the dev server:

```bash
npm install
npm run dev
```

Then open:

```text
http://localhost:3000
```

## Notes

- Certifications, customer logos and factory photos are intentionally not invented.
- The homepage uses verified product ranges from the uploaded catalog where available.
- Replace `https://www.paurak.com` in JSON-LD with the final production domain before launch.
