# Gushwork Assignment - Responsive Product Page

Vanilla HTML, CSS, and JavaScript implementation matching the Figma design specifications.

## Files

- **index.html** – Shell page: loads 11 section fragments from **sections/** via `sections-loader.js`.
- **sections-loader.js** – Fetches and injects section HTML; fires `sectionsLoaded` for script.js.
- **sections/** – 11 HTML fragments (01-hero.html … 11-applications.html).
- **styles.css** – Layout and styling (Flexbox/Grid), design tokens, responsive breakpoints.
- **script.js** – Sticky header, product image carousel with hover zoom, FAQ accordion, applications carousel nav, catalogue form handling.
- **assets/** – Images (e.g. `hero-fold-v2.png`). Add more carousel/app images here and update paths in `index.html` if needed.

## Features

1. **Sticky header**  
   Appears when the user scrolls past ~80% of the first viewport height; hides when scrolling back up. Uses CSS transitions and is positioned above the main “Products >” nav.

2. **Image carousel with zoom**  
   - Prev/next buttons and thumbnail tabs.  
   - Hover over the main image to show a circular zoom lens (2x) that follows the cursor.

3. **Responsive layout**  
   - Desktop: two-column hero, 3-column feature grid, horizontal applications carousel.  
   - Tablet: single-column hero, 2-column features, stacked catalogue.  
   - Mobile: single column, stacked actions, touch-friendly carousels.

4. **FAQ accordion**  
   Expand/collapse with smooth max-height transition and arrow icon toggle.

5. **Request catalogue**  
   Form with email field and “Request Catalogue” button; submit is intercepted in JS (e.g. for validation or API call).

## Running locally

**Use a local HTTP server** so that `sections-loader.js` can fetch the section files (opening `index.html` as `file://` will block fetch). Example:

```bash
npx serve .
```

Then open the URL shown (e.g. http://localhost:3000).

## Assets

- `assets/hero-fold-v2.png` is used for the hero carousel and applications cards.  
- To use separate images per slide, add files to `assets/` and update the `src` attributes in the relevant section files under **sections/**.

## Browser support

Tested with modern evergreen browsers. Uses `scroll-behavior: smooth`, `backdrop-filter`, and `requestAnimationFrame` for scroll handling.
