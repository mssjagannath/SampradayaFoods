# Sampradaya Foods

A simple showcase website for Sampradaya Foods, a home kitchen making Telugu sweets and savouries on a pre-order basis. There is no online checkout: every "Order on WhatsApp" button opens a WhatsApp chat with a ready-written message.

## Things you will edit most often

| What | Where |
|---|---|
| WhatsApp number, phone, email, Instagram, show/hide prices | `config.public.js` |
| Menu items, Telugu names and prices (all per kg) | `catalogue.js` |
| Photos | `assets/` (add `image:'assets/name.webp'` to an item in `catalogue.js` to show it) |
| Homepage wording | `index.html` |
| FAQ wording | the FAQ list in `index.html` and `faq.html` |

## Local preview

```bash
python3 -m http.server 4173
```

Then open http://127.0.0.1:4173/. No build step is needed; the site is plain HTML, CSS and JavaScript and is published with GitHub Pages.
##Local
