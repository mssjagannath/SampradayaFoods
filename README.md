# Sampradaya Foods

Independent, static-first storefront implementation for the Sampradaya Foods visual reference. The application is isolated from `ikshwaaksnutrition`, TaskyMed and Commander, and follows the reference site's directly-deployable HTML/CSS/JS architecture.

## Local preview

```bash
cd SampradayaFoods
python3 -m http.server 4173
```

Open [http://127.0.0.1:4173/](http://127.0.0.1:4173/).

The package script is also available as `npm run start`; it only invokes Python's local static server. `package.json` is optional convenience metadata, not a build system: no `npm install`, bundler, Node runtime or build command is required.

All pages are ordinary root-level HTML files. `chrome.js` injects shared header/footer markup for secondary pages, `config.public.js` contains non-secret public configuration, `catalogue.js` contains the independent catalogue fixture, and `shared.js` contains small browser utilities. `tokens.css`, `styles.css` and `product-page.css` keep the design system modular.

## Current scope

- Heritage homepage closely follows the supplied mockup composition.
- Original circular logo is used as supplied.
- Generated food images are separated in `assets/` and identified in `docs/asset-inventory.md` as development-generated placeholders requiring business approval before production use.
- Catalogue cards, bilingual language control, search, mobile menu, local cart persistence, enquiry form, FAQ, responsive layouts and checkout hand-off state are implemented.
- Prices in the local review catalogue are fixture values and must be replaced with an approved price list before publishing.
- No real payment, order, customer-record, shipping, WhatsApp business number or production API is connected.

## Documents

- [Source reuse and gap analysis](docs/source-reuse-map.md)
- [Static architecture comparison](docs/architecture-comparison.md)
- [Design tokens](docs/design-tokens.md)
- [Asset inventory](docs/asset-inventory.md)
- [Verification report](docs/verification-report.md)
- [Missing business information](docs/missing-business-information.md)
- [.env.example](.env.example)

## Deployment direction

This static build can be served by any static host. Before public deployment, replace fixture business data, configure a server-side order/payment adapter, configure shipping and policies, add production analytics only with consent, and run browser-based visual/performance/accessibility verification.
