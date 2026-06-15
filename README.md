# Thulasi Gold Covering & Fashion Jewellery — Landing Page

A production-ready landing page for Thulasi Gold Covering & Fashion Jewellery, Vadipatti, Madurai.

## Project Structure

```
thulasi-jewellery/
├── index.html        Main HTML — semantic, SEO-optimised
├── styles.css        All styles — responsive, animated, pink/gold theme
├── script.js         JS — animations, scroll effects, 3D jewel
├── assets/
│   └── icons/        (for future favicon/icon additions)
└── README.md         This file
```

## Features

- **3D Animated Hero** — Rotating diamond gem with particle canvas
- **Fully Responsive** — Mobile-first, tested 320px to 4K
- **7 Product Categories** — Each with custom SVG jewel illustration
- **Promotional Offer Banner** — Animated HOTBOX gift box
- **Scroll Reveal Animations** — Elements fade in as you scroll
- **Card Tilt Effect** — 3D hover tilt on desktop (skipped on touch)
- **Active Nav Highlighting** — Nav links highlight on section scroll
- **Smooth Scroll** — All anchor links use smooth scrolling
- **Back to Top** — Appears after scrolling 400px
- **Ticker Bar** — Auto-scrolling product/promo ticker
- **Local Business SEO** — JSON-LD structured data, meta tags
- **WCAG Accessible** — Semantic HTML, ARIA labels, focus states
- **Performance Optimised** — Canvas pauses when off-screen, reduced motion respected

## Getting Started

No build process needed. This is a pure HTML/CSS/JS project.

### Local Development

```bash
# Option 1: Python simple server
python3 -m http.server 8080
# Then open: http://localhost:8080

# Option 2: Node http-server
npx http-server .
# Then open: http://localhost:8080

# Option 3: VS Code Live Server
# Install the "Live Server" extension and click "Go Live"
```

### Deployment Options

**GitHub Pages**
1. Push this folder to a GitHub repository
2. Go to Settings → Pages → Deploy from branch (main)
3. Your site will be live at `https://yourusername.github.io/repo-name`

**Netlify (Recommended — Free)**
1. Go to [netlify.com](https://netlify.com) and sign in
2. Drag and drop this entire folder into the Netlify deploy area
3. Your site goes live instantly with a public URL

**Hostinger / cPanel Hosting**
1. Compress this folder as a ZIP file
2. Upload via cPanel File Manager to `public_html/`
3. Extract and the site is live

## Customisation

### Colors (in `styles.css` `:root`)
```css
--pink-deep: #d4678a;    /* Primary pink */
--pink-mid:  #e891af;    /* Medium pink */
--gold:      #c9a840;    /* Gold accent */
```

### Store Details (in `index.html`)
- Phone: search for `073050 80201` — replace as needed
- Address: search for `RV Complex`
- Google Maps embed: replace the `<iframe src="..."` URL with your actual Google Maps embed URL

### Getting Your Real Google Maps Embed
1. Go to [Google Maps](https://maps.google.com)
2. Search for "Thulasi Gold Covering Fashion Jewellery Vadipatti"
3. Click Share → Embed a map → Copy HTML
4. Replace the `<iframe>` in the `#contact` section with the copied embed

### Adding Real Product Photos
Replace the SVG jewel icons in `.cat-3d-jewel` with `<img>` tags:
```html
<div class="cat-icon-wrap">
  <img src="assets/bridal-set.jpg" alt="Bridal Jewellery" class="cat-product-img" />
</div>
```

Add to CSS:
```css
.cat-product-img {
  width: 120px;
  height: 120px;
  object-fit: cover;
  border-radius: 50%;
  box-shadow: 0 4px 20px rgba(212, 103, 138, 0.3);
}
```

## Browser Support

| Browser | Support |
|---------|---------|
| Chrome  | ✅ Full |
| Firefox | ✅ Full |
| Safari  | ✅ Full |
| Edge    | ✅ Full |
| Mobile Chrome | ✅ Full |
| Mobile Safari | ✅ Full |

## Performance Notes

- No external JS libraries (everything is vanilla JS)
- Google Fonts loaded with `preconnect` for speed
- Canvas animation pauses when hero is off-screen
- Reduced-motion CSS respected for accessibility
- All SVG icons are inline (no HTTP requests for images)

## SEO Tags Included

- Title, description, keywords meta tags
- Open Graph tags for social sharing
- JSON-LD LocalBusiness structured data
- Semantic HTML5 elements (section, article, nav, footer, address)
- ARIA labels on interactive elements

---

*Built for Thulasi Gold Covering & Fashion Jewellery, Vadipatti, Madurai. © 2025*
