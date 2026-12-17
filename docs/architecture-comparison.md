# Static architecture comparison

| Capability | `ikshwaaksnutrition` reference | `SampradayaFoods` after correction |
|---|---|---|
| Serving model | Direct static HTML through GitHub Pages/equivalent | Same; `python3 -m http.server 8080` works directly |
| Build dependency | None | None; `package.json` is optional convenience metadata only |
| Independent pages | Homepage, products, blogs, investors, privacy, terms | Homepage, category pages, four product pages, journal, two articles, story, FAQ, bulk/contact/tracking, cart, policies |
| Shared chrome | `amroth-chrome.js` | `chrome.js` with Sampradaya navigation/footer and active-page state |
| Shared JavaScript | `script.js`, QR utility | `shared.js`, `catalogue.js`, `category.js`, `product.js`, homepage `app.js` |
| Public configuration | `config.public.js` | `config.public.js`; no credentials or customer data |
| CSS organization | `styles.css`, visual system, material tokens | `tokens.css`, `styles.css`, `product-page.css` |
| Product catalogue | Amroth enquiry/provisional content | Independent Sampradaya fixture catalogue only |
| Enquiry | Client-side validation and configurable endpoint pattern | Client-side validation with no submission endpoint until authorised |
| WhatsApp | Configurable public number | Unconfigured until verified business number exists |
| Cart/checkout | Not authoritative in reference | Local cart display/persistence only; payment intentionally disabled |
| SEO | Per-page metadata, sitemap, robots, CNAME | Per-page metadata, sitemap, robots, CNAME |
| Legal/policy pages | Privacy and terms | Privacy, terms, shipping, returns, FAQ, tracking/contact pages |
| Sensitive operations | Kept outside static files | Same; payment and customer records are not present |
