# RUNNING_GUIDE

## 1. Run Locally
Use any static server from project root (`rkelectronics.live`):

```bash
npx serve .
```

Then open the shown localhost URL.

Alternative: Use VS Code Live Server.

## 2. Deploy on Vercel
1. Push project to GitHub.
2. Import repo in Vercel.
3. Framework: **Other**.
4. Build command: leave empty.
5. Output directory: root (`.`).
6. Deploy.

## 3. Update Social Media Links
File: `assets/js/config.js`

Update:
- `CONFIG.social.facebook`
- `CONFIG.social.instagram`
- `CONFIG.social.whatsapp`
- `CONFIG.social.youtube`

All pages auto-use these values via shared JS binding.

## 4. Add New Products
File: `data/products.json`

For each product add:
- `id`
- `name`
- `category`
- `categoryLabel`
- `price`
- `image`
- `images[]`
- `description`
- `shortSpecs`
- `specifications{}`
- `features[]`
- `badge`

Product cards and detail page read directly from this JSON.

## 5. Edit Translations
File: `assets/js/translations.js`

1. Add/update keys in `en` and `hi`.
2. Use `data-i18n="your_key"` in HTML.

## 6. Add / Replace Images
Folder: `assets/images`

Steps:
1. Add your image files.
2. Update image paths in `data/products.json` or page HTML.
3. Keep files optimized (prefer WebP/SVG for speed).

## 7. Modify Contact Form Behavior
Current behavior:
- Forms trigger WhatsApp prefilled message.
- Handler: `APP.handleContactSubmit()` in `assets/js/app.js`.

To switch to Formspree/Web3Forms:
1. Replace logic in `handleContactSubmit` with `fetch` POST.
2. Keep WhatsApp fallback CTA visible.

## 8. Update SEO Metadata
Per page:
- `<title>`
- `<meta name="description">`
- canonical
- Open Graph tags

Schema helpers:
- `assets/js/seo.js`

Global business schema values:
- `assets/js/config.js`

## 9. Manage Dark Mode
Files:
- `assets/js/darkmode.js`
- CSS variables in `assets/css/global.css`

Theme storage key:
- `rk_theme`

## 10. Troubleshooting
### Styles not loading
Check CSS paths start with `/assets/css/...`.

### Product cards not visible
Check `data/products.json` JSON validity and browser console errors.

### Translation not changing
Confirm `data-i18n` key exists in both `en` and `hi` dictionaries.

### Map not visible
Check `<iframe data-map>` is present and internet is available.

### WhatsApp enquiry not opening
Verify number format in `CONFIG.business.whatsappNumbers` (country code included, no `+`).
