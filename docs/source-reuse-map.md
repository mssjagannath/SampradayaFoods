# Source reuse and gap analysis

## Repository boundaries

`SampradayaFoods/` is the only write target. `ikshwaaksnutrition/` was inspected read-only and had a clean Git status. No source file, asset, secret or customer data was copied from it.

| Reference capability | What exists in ikshwaaksnutrition | Sampradaya decision | Location / reason |
|---|---|---|---|
| Site chrome and responsive nav | Static HTML chrome in `amroth-chrome.js`, page-level markup and CSS | ADAPT | `index.html`, `styles.css`, `app.js`; new brand hierarchy and mockup spacing take priority |
| Product/category presentation | Static product/category cards and product pages | ADAPT | `product-grid`, category tiles; Sampradaya products and visual language are independent |
| Enquiry form validation | Client-side single enquiry form and consent flow | ADAPT | `#enquiry-form` in `index.html`, submit handler in `app.js` |
| WhatsApp entry point | Configurable/static WhatsApp link patterns | ADAPT | Enquiry section uses an unconfigured generic link; real business number is intentionally not assumed |
| FAQ accordion | Native/JS FAQ presentation | REUSE PATTERN | Native `<details>` elements in `index.html` for keyboard-friendly disclosure |
| Assistant | Static assistant launcher and quick replies | REPLACE | No assistant is exposed until approved catalogue/policy data and a bilingual service endpoint exist |
| SEO metadata | Page metadata, Organization/FAQ schema in source | ADAPT | Basic metadata is present; verified organization and product schema are a deployment task |
| Image handling | Static local images and a fallback asset | REPLACE | New independent asset inventory; generated food images are explicitly provisional |
| Catalogue, pricing, stock | Provisional enquiry-only Amroth content | REPLACE | Independent local fixture catalogue; no Amroth data or claims are reused |
| Cart / checkout / orders | Not present as an authoritative self-serve system | NEW | `app.js` local cart only; payment/order backend is intentionally not connected |
| Authentication / customer records | Not present as reusable production service in the reference repo | NEW | No authentication or customer data added |
| Admin / backend / database | Not present in the static reference repository | NEW | Requires a separately authorised Sampradaya service boundary |
| Docker / deployment | No production container contract in the inspected reference | NEW | Static host direction documented in README; no speculative infrastructure added |
