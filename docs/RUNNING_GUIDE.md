# R K Electronics Website - Running Guide

## Table of Contents

1. [Getting Started](#getting-started)
2. [Project Structure](#project-structure)
3. [How to Run Locally](#how-to-run-locally)
4. [Configuration](#configuration)
5. [Adding Products](#adding-products)
6. [Editing Content](#editing-content)
7. [Deployment Guide](#deployment-guide)
8. [Maintenance](#maintenance)
9. [Troubleshooting](#troubleshooting)
10. [FAQ](#faq)

---

## Getting Started

### Prerequisites

- Web browser (Chrome, Firefox, Safari, or Edge)
- Code editor (VS Code recommended)
- Basic knowledge of HTML and JavaScript (optional)
- Git (for version control)

### Quick Start

1. Open `index.html` in a web browser
2. Website loads instantly - no server required for development
3. For production, deploy to Vercel, Netlify, or any static hosting

---

## Project Structure

```
rkelectronics.live/
├── index.html                          # Home page
├── robots.txt                          # SEO robots file
├── sitemap.xml                         # SEO sitemap
│
├── assets/
│   ├── css/
│   │   ├── global.css                 # Base styles and variables
│   │   ├── utilities.css              # Utility classes
│   │   ├── components.css             # Component styles
│   │   ├── animations.css             # Animations
│   │   └── responsive.css             # Responsive design
│   │
│   ├── js/
│   │   ├── config.js                  # Global configuration ⭐ EDIT THIS FOR SETTINGS
│   │   ├── translations.js            # Language translations ⭐ EDIT FOR NEW LANGUAGES
│   │   ├── darkmode.js                # Dark/light mode
│   │   ├── products.js                # Product manager
│   │   ├── seo.js                     # SEO utilities
│   │   └── app.js                     # Main app
│   │
│   ├── images/                        # Product & shop images
│   │   ├── hero-banner.jpg
│   │   ├── hero-product.png
│   │   ├── shop-interior.jpg
│   │   ├── shop-exterior.jpg
│   │   ├── product-*.jpg
│   │   └── gallery-*.jpg
│   │
│   ├── icons/
│   │   ├── favicon.svg
│   │   ├── favicon.png
│   │   └── logo.svg
│   │
│   └── fonts/                         # Custom fonts (if any)
│
├── pages/
│   ├── products.html                  # Products page
│   ├── services.html                  # Services page
│   ├── about.html                     # About page
│   ├── contact.html                   # Contact page
│   ├── gallery.html                   # Gallery page
│   └── faq.html                       # FAQ page
│
├── data/
│   └── products.json                  # ⭐ PRODUCT DATABASE - EDIT HERE
│
├── components/                        # Reusable HTML components (future use)
├── docs/
│   ├── PROJECT_REPORT.md              # Project details
│   └── RUNNING_GUIDE.md              # This file
│
└── Instruction/
    └── 1.md                           # Original requirements
```

---

## How to Run Locally

### Option 1: Simple Browser Open (No Server)

1. Right-click on `index.html`
2. Select "Open with" → Choose your browser
3. Website opens instantly

**Pros**: Simple, no setup needed
**Cons**: No real server simulation

### Option 2: Using Python (Recommended for Development)

**Python 3.x:**

```bash
# Navigate to project folder
cd rkelectronics.live

# Start server
python -m http.server 8000

# Open browser: http://localhost:8000
```

**Python 2.x:**

```bash
python -m SimpleHTTPServer 8000
```

### Option 3: Using Node.js

```bash
# Install http-server globally (one time)
npm install -g http-server

# Navigate to project and run
cd rkelectronics.live
http-server

# Opens at http://localhost:8080
```

### Option 4: VS Code Live Server Extension

1. Install "Live Server" extension in VS Code
2. Right-click on `index.html`
3. Select "Open with Live Server"
4. Browser opens at http://127.0.0.1:5500

---

## Configuration

### Main Configuration File: `assets/js/config.js`

Edit this file to change:

#### 1. **Business Information**

```javascript
business: {
  name: 'R K Electronics',
  address: 'Bus Stand Supaul Bazar, Biraul, Darbhanga, Bihar - 847103',
  phone: ['+91 8210742587', '+91 9508162024'],
  whatsapp: ['+918210742587', '+919508162024'],
  proprietor: 'Surendra Sharma',
  email: 'contact@rkelectronics.com'
}
```

#### 2. **Social Media Links**

```javascript
social: {
  facebook: 'https://facebook.com/rkelectronics',
  instagram: 'https://instagram.com/rkelectronics',
  whatsapp: 'https://wa.me/918210742587',
  youtube: 'https://youtube.com'
}
```

**To Update:**

- Replace URLs with your actual social media pages
- Change phone numbers for WhatsApp integration
- Update email address for contact forms

#### 3. **Business Hours**

```javascript
hours: {
  monday: '9:00 AM - 6:00 PM',
  // ... etc
}
```

#### 4. **Theme Colors**

```javascript
theme: {
  primaryColor: '#1e3a8a',    // Dark blue
  accentColor: '#f97316',      // Orange
  // ... other colors
}
```

To change the entire color scheme:

1. Edit `theme` object in `config.js`
2. Update CSS variables in `assets/css/global.css` :root section

#### 5. **Technician Information**

```javascript
technicians: [
    {
        id: 1,
        name: "Surendra Sharma",
        qualification: "ITI West Bengal",
        experience: "20+ years",
        image: "/assets/images/technician-1.jpg",
    },
];
```

---

## Adding Products

### Where Products Are Stored

Products are stored in `data/products.json`

### How to Add a New Product

#### Step 1: Edit `data/products.json`

```json
{
    "products": [
        {
            "id": 6,
            "name": "New Product Name",
            "nameHi": "नया उत्पाद नाम",
            "category": "led-tv",
            "price": 15000,
            "image": "/assets/images/new-product.jpg",
            "description": "Product description",
            "descriptionHi": "उत्पाद विवरण",
            "specifications": {
                "spec1": "value1",
                "spec2": "value2"
            },
            "features": ["Feature 1", "Feature 2"],
            "inStock": true,
            "badge": "Best Seller"
        }
    ]
}
```

#### Step 2: Add Product Image

1. Save image to `assets/images/`
2. Update `image` path in JSON
3. Keep images under 500KB for performance

#### Step 3: Available Categories

- `atta-chakki` - Atta Chakki Machines
- `led-tv` - LED TVs
- `smart-tv` - Smart TVs
- `repair-services` - Repair Services

#### Step 4: Badge Options

- Leave empty for no badge
- `"badge": "Best Seller"`
- `"badge": "Popular Service"`
- `"badge": "New"`
- `"badge": "Authorized Dealer"`

### Product Fields Explained

| Field          | Required | Example              | Notes               |
| -------------- | -------- | -------------------- | ------------------- |
| id             | Yes      | 1                    | Unique identifier   |
| name           | Yes      | "Orient Atta Chakki" | English name        |
| nameHi         | No       | "ओरिएंट अट्टा चक्की" | Hindi name          |
| category       | Yes      | "atta-chakki"        | Must match category |
| price          | Yes      | 12999                | Use 0 for services  |
| image          | Yes      | "/assets/images/..." | PNG or JPG          |
| description    | Yes      | "High quality..."    | Short description   |
| specifications | No       | {key: value}         | Product specs       |
| features       | No       | ["Feature 1", ...]   | List of features    |
| inStock        | Yes      | true/false           | Availability        |
| badge          | No       | "Best Seller"        | Optional badge      |

---

## Editing Content

### Home Page Sections

#### 1. **Hero Section** (`index.html`)

Find this section in HTML and edit:

```html
<h1>Trusted Electronics & Atta Chakki Store in Biraul</h1>
<p>Authorized Orient & Saffron Atta Chakki Dealer...</p>
```

#### 2. **About Section**

Edit the text and images in the "About R K Electronics" section

#### 3. **Services Section**

- Edit service titles and descriptions
- Update service icons (current: 🔧 📺 🏠)

#### 4. **Contact Information**

Edit in `assets/js/config.js`:

```javascript
business: {
  address: 'Your Address',
  phone: ['Phone 1', 'Phone 2']
}
```

### Editing Other Pages

#### Products Page (`pages/products.html`)

- Product display is automatic from `data/products.json`
- Edit page title and heading

#### Services Page (`pages/services.html`)

- Edit service cards and descriptions
- Update process steps

#### About Page (`pages/about.html`)

- Edit company story
- Update team member info
- Add team photos to `assets/images/`

#### Contact Page (`pages/contact.html`)

- Address, phone, hours are auto-loaded from `config.js`
- Edit map embed URL for Google Maps

#### FAQ Page (`pages/faq.html`)

- Add/remove FAQ items directly in HTML
- Use `<details>` and `<summary>` tags

---

## Deployment Guide

### Option 1: Deploy to Vercel (Recommended)

#### Step 1: Prepare Project

```bash
# Ensure you're in project folder
cd rkelectronics.live
```

#### Step 2: Initialize Git (if not already done)

```bash
git init
git add .
git commit -m "Initial commit - R K Electronics website"
```

#### Step 3: Push to GitHub

1. Create GitHub account if needed
2. Create new repository
3. Push local files:

```bash
git remote add origin https://github.com/yourusername/rkelectronics-live.git
git branch -M main
git push -u origin main
```

#### Step 4: Deploy on Vercel

1. Go to [vercel.com](https://vercel.com)
2. Sign up with GitHub
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"
6. Your site is live at `yourproject.vercel.app`

#### Step 5: Custom Domain (Optional)

1. Go to Vercel project settings
2. Add custom domain
3. Update DNS records at domain registrar
4. Wait for DNS propagation

### Option 2: Deploy to Netlify

#### Step 1: Connect GitHub

1. Go to [netlify.com](https://netlify.com)
2. Sign up with GitHub
3. Click "New site from Git"

#### Step 2: Configure

1. Select your repository
2. Build settings: Leave blank (static site)
3. Deploy directory: `.` (root)
4. Click "Deploy"

### Option 3: Deploy to Traditional Hosting

#### Step 1: Get Hosting

- Bluehost, GoDaddy, HostGator, etc.
- Choose plan with FTP access

#### Step 2: Upload Files

Using FileZilla or hosting panel:

1. Connect via FTP
2. Upload all files to `public_html/` or `www/` folder
3. Ensure index.html is in root folder

#### Step 3: Verify

- Visit your domain
- Check all pages load correctly

---

## Maintenance

### Regular Tasks

#### Daily

- Monitor contact form submissions (via WhatsApp)
- Check social media messages
- Respond to customer inquiries

#### Weekly

- Check website uptime
- Verify all links work
- Review product availability

#### Monthly

- Update product prices if needed
- Add new product images
- Check analytics (when setup)
- Review SEO performance

#### Quarterly

- Review and update FAQ section
- Update testimonials
- Check competitor websites
- Plan new features

### Updating Products

```javascript
// Edit data/products.json
// Update product details, prices, availability
// Changes reflect immediately on website
```

### Backing Up

```bash
# Create backup folder
mkdir backups
mkdir backups/backup-$(date +%Y-%m-%d)

# Copy all files
cp -r . backups/backup-$(date +%Y-%m-%d)/

# Or use Git
git tag backup-$(date +%Y-%m-%d)
git push origin backup-$(date +%Y-%m-%d)
```

---

## Troubleshooting

### Images Not Loading

**Problem**: Images appear as broken
**Solution**:

- Check image file exists in `assets/images/`
- Verify image path is correct in HTML/JSON
- Ensure file names match case sensitivity
- Optimize images (< 500KB recommended)

### Styles Look Broken

**Problem**: No styling or weird layout
**Solution**:

- Check all CSS files are loaded
- Clear browser cache (Ctrl+Shift+Delete)
- Verify CSS file paths are correct
- Check browser console for errors (F12)

### Form Not Working

**Problem**: Contact form not sending
**Solution**:

- Form works with WhatsApp integration
- Verify phone number in config.js
- Check browser doesn't block pop-ups
- Test on different browser

### Dark Mode Not Working

**Problem**: Theme toggle not changing theme
**Solution**:

- Check JavaScript console for errors (F12)
- Verify CSS variables are defined
- Clear localStorage: `localStorage.clear()`
- Refresh page

### Mobile Menu Not Opening

**Problem**: Hamburger menu doesn't work on mobile
**Solution**:

- Check JavaScript is enabled
- Verify mobile breakpoints in CSS
- Test on actual mobile device
- Check console for JavaScript errors

### Website Very Slow

**Problem**: Page loads slowly
**Solution**:

- Compress images (use TinyPNG or similar)
- Check image file sizes (< 200KB each)
- Enable browser caching
- Minimize CSS/JavaScript
- Use CDN for faster delivery

---

## FAQ

### Q: How do I change the website colors?

**A:** Edit `/assets/css/global.css` CSS variables in `:root` section, or update theme object in `config.js`

### Q: Can I use my own images?

**A:** Yes! Replace images in `assets/images/` with your own. Keep aspect ratios and optimize sizes.

### Q: How do I add a new page?

**A:**

1. Copy an existing page (e.g., `services.html`)
2. Rename it (e.g., `warranty.html`)
3. Edit content
4. Add link to navbar in all pages
5. Add to sitemap.xml

### Q: How do I change prices of products?

**A:** Edit `data/products.json` - change the `price` field for each product

### Q: Can I add video to products?

**A:** Current setup is image-based. To add videos:

1. Use YouTube embed in product details page
2. Or add `<video>` tag to product HTML section

### Q: How do I track website visitors?

**A:** Setup Google Analytics:

1. Create Analytics account at google.com/analytics
2. Get tracking ID
3. Add to all HTML pages before `</head>`:

```html
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
    window.dataLayer = window.dataLayer || [];
    function gtag() {
        dataLayer.push(arguments);
    }
    gtag("js", new Date());
    gtag("config", "GA_ID");
</script>
```

### Q: How do I add more languages?

**A:** Edit `assets/js/translations.js`:

1. Add new language object (e.g., `fr` for French)
2. Translate all strings
3. Add language option to select dropdown in navbar

### Q: Can I use this without internet?

**A:** Yes! Open `index.html` directly in browser (no internet needed for local viewing)

### Q: How do I remove a product?

**A:** In `data/products.json`, delete the product object

### Q: Can I add customer reviews?

**A:** Current setup doesn't support database. You can:

1. Manually add testimonials to index.html
2. Use third-party service like Trustpilot
3. Add backend later for dynamic reviews

### Q: What if I want to accept online payments?

**A:** Add payment gateway:

1. Razorpay (India-friendly)
2. Stripe
3. PayPal
4. Requires backend setup

### Q: How often should I update content?

**A:**

- Product prices: Monthly
- Blog/News: As often as possible (helps SEO)
- Photos: Quarterly
- Contact info: When changes

---

## Support & Resources

### Learning Resources

- [MDN Web Docs](https://developer.mozilla.org) - HTML/CSS/JS documentation
- [CSS Tricks](https://css-tricks.com) - CSS tutorials
- [JavaScript.info](https://javascript.info) - JavaScript guide

### Tools

- [TinyPNG](https://tinypng.com) - Image compression
- [Google PageSpeed](https://pagespeed.web.dev) - Performance testing
- [SEO Checker](https://seotester.org) - SEO analysis
- [Wave Accessibility](https://wave.webaim.org) - Accessibility testing

### Analytics & Monitoring

- Google Analytics
- Google Search Console
- Vercel Analytics (if deployed)

---

## Quick Reference

### Adding a New Product

1. Edit `data/products.json`
2. Add product image to `assets/images/`
3. Save and refresh page

### Changing Contact Info

Edit `assets/js/config.js`:

```javascript
business: {
  phone: ['+91 YOUR_NUMBER'],
  address: 'YOUR_ADDRESS'
}
```

### Updating Business Hours

Edit `assets/js/config.js`:

```javascript
hours: {
    monday: "YOUR_HOURS";
}
```

### Changing Colors

Edit `:root` in `assets/css/global.css`:

```css
--primary: #YOUR_COLOR;
--accent: #YOUR_COLOR;
```

### Adding Language

1. Edit `assets/js/translations.js`
2. Add new TRANSLATIONS object
3. Add to language selector in navbar

---

## Conclusion

This website is designed to be easy to maintain and update. Most changes can be made by editing configuration files or JSON data, without touching code.

For questions or issues, refer back to this guide or contact a web developer for assistance.

**Happy maintaining! 🚀**

---

**Last Updated**: May 23, 2024
**Version**: 1.0
**Status**: Production Ready ✅
