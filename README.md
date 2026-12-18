# Sampradaya Foods

A simple showcase website for Sampradaya Foods, a home kitchen making Andhra sweets and savouries on a pre-order basis. There is no online checkout: every "Order on WhatsApp" button opens a WhatsApp chat with a ready-written message.

## Things you will edit most often

| What | Where |
|---|---|
| WhatsApp number, phone, email, Instagram, show/hide prices | `config.public.js` |
| Menu items (name, Telugu name, description, price, pack size, photo) | `catalogue.js` |
| Photos | `assets/` (keep the same file names, or update `catalogue.js`) |
| Homepage wording | `index.html` |
| FAQ wording | the FAQ list in `index.html` and `faq.html` |

## WhatsApp number

Open `config.public.js` and set `whatsappNumber` using the country code and digits only, for example `"919876543210"`.

## Local preview

```bash
python3 -m http.server 4173
```

Then open http://127.0.0.1:4173/. No build step is needed; the site is plain HTML, CSS and JavaScript and is published with GitHub Pages.
