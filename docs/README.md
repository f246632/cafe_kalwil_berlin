# Café Kalwil Berlin - Website

A professional, responsive website for Café Kalwil Berlin, a vintage-style café in Schöneberg.

![Café Kalwil Berlin](../images/hero.jpg)

## Overview

This website showcases Café Kalwil Berlin, featuring:
- **Vintage Aesthetic**: Design inspired by the café's rich red walls, ornate chandeliers, and antique furniture
- **Full Responsiveness**: Optimized for all devices from mobile (320px) to 4K displays
- **Modern Web Standards**: Built with HTML5, CSS3, and vanilla JavaScript
- **SEO Optimized**: Proper semantic markup and meta tags
- **Accessibility**: WCAG 2.1 AA compliant

## Design Inspiration

The website design was carefully crafted based on actual images of Café Kalwil Berlin:

### Color Palette
- **Primary Red** (#8B1538): Deep burgundy from the café's signature walls
- **Accent Red** (#C41E3A): Brighter red for hover states and accents
- **Gold** (#D4AF37): Inspired by the café's chandelier gold tones
- **Cream** (#F5F5DC): Warm, inviting background color
- **Dark Wood** (#3E2723): Rich brown from antique furniture

### Typography
- **Headings**: Playfair Display (elegant, vintage serif)
- **Body Text**: Lato (clean, modern sans-serif)

### Atmosphere
The design captures the café's unique character:
- Elegant chandeliers and classical portraits
- Rich, warm color scheme
- Vintage European coffee house tradition
- Cozy, intimate atmosphere

## Features

### Sections
1. **Hero** - Stunning full-screen introduction with the café's signature interior
2. **About** - Story, features (organic coffee, homemade cakes, vintage atmosphere)
3. **Menu** - Interactive tabs for Breakfast, Lunch, Coffee & Drinks, Cakes & Pastries
4. **Gallery** - Beautiful photo grid showcasing the café and its offerings
5. **Location** - Google Maps integration, hours, contact information
6. **Contact** - Contact form and social media links

### Interactive Elements
- Smooth scrolling navigation
- Mobile-responsive hamburger menu
- Interactive menu tabs
- Hover effects on gallery images
- Google Maps integration with custom styling
- Contact form with validation
- Back-to-top button
- Scroll-based animations

## Business Information

- **Name**: Café Kalwil Berlin
- **Address**: Motzstraße 30, 10777 Berlin, Germany
- **Phone**: +49 30 23638818
- **Website**: [cafekalwilberlin.de](https://www.cafekalwilberlin.de)
- **Hours**: Monday-Sunday, 09:00 - 22:00
- **Breakfast**: 09:00 - 15:00 daily
- **Lunch**: Monday - Friday
- **Near**: U Nollendorfplatz

### Specialties
- Organic fair-trade coffee
- Homemade cakes by Wunderkuchen
- Large breakfast menu
- Vegetarian and vegan options
- Vintage Viennese coffee house atmosphere

## Local Development

### Quick Start

1. **Navigate to project directory**:
   ```bash
   cd /Users/m./caffeberlin/cafe_kalwil_berlin
   ```

2. **Start a local server** (choose one method):

   **Option A - Python 3** (recommended):
   ```bash
   python3 -m http.server 8000
   ```

   **Option B - Python 2**:
   ```bash
   python -m SimpleHTTPServer 8000
   ```

   **Option C - Node.js (http-server)**:
   ```bash
   npx http-server -p 8000
   ```

   **Option D - PHP**:
   ```bash
   php -S localhost:8000
   ```

3. **Open in browser**:
   ```
   http://localhost:8000
   ```

### File Structure

```
cafe_kalwil_berlin/
├── index.html              # Main HTML file
├── css/
│   └── style.css          # Styles with café-inspired color scheme
├── js/
│   └── script.js          # Interactive functionality
├── images/                 # Optimized café images
│   ├── hero.jpg
│   ├── interior-1.jpg
│   ├── interior-2.jpg
│   ├── cappuccino.jpg
│   ├── cheesecake.jpg
│   ├── cake.jpg
│   ├── juice.jpg
│   ├── charcuterie.jpg
│   └── coffee.jpg
└── docs/
    └── README.md          # This file
```

## Google Maps Setup (Optional Enhancement)

To enable the interactive Google Maps:

1. Get a Google Maps API key from [Google Cloud Console](https://console.cloud.google.com/)
2. Open `js/script.js`
3. Replace `YOUR_API_KEY` with your actual API key:
   ```javascript
   script.src = 'https://maps.googleapis.com/maps/api/js?key=YOUR_ACTUAL_KEY&callback=initMap';
   ```

**Note**: The site includes a fallback link to Google Maps that works without an API key.

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers (iOS Safari, Chrome Mobile)

## Technical Specifications

### HTML5 Features
- Semantic elements (`<nav>`, `<section>`, `<footer>`)
- Proper heading hierarchy
- ARIA labels for accessibility
- Optimized meta tags for SEO

### CSS3 Features
- CSS Grid and Flexbox layouts
- CSS Variables for theming
- Smooth animations and transitions
- Mobile-first responsive design
- Custom media queries for all breakpoints

### JavaScript Features
- Vanilla JavaScript (no dependencies)
- ES6+ syntax
- Intersection Observer API for scroll animations
- Debounced scroll events for performance
- Lazy loading for images

### Performance Optimizations
- Optimized image sizes
- Lazy loading for images
- Debounced scroll events
- CSS and JavaScript minification ready
- Fast loading times

### Accessibility (WCAG 2.1 AA)
- Proper semantic HTML
- ARIA labels where needed
- Keyboard navigation support
- Focus indicators
- Sufficient color contrast
- Responsive text sizing
- Reduced motion support

## Deployment

### GitHub Pages

1. Push to GitHub (see GitHub Setup section)
2. Go to repository Settings > Pages
3. Select main branch as source
4. Your site will be available at: `https://f246632.github.io/cafe_kalwil_berlin/`

### Other Hosting Options

The website is pure HTML/CSS/JavaScript and can be hosted on:
- Netlify (drag and drop deployment)
- Vercel
- AWS S3 + CloudFront
- Any traditional web hosting service

Simply upload all files to your hosting provider's web root directory.

## Customization

### Changing Colors

Edit CSS variables in `css/style.css`:
```css
:root {
    --primary-red: #8B1538;
    --accent-red: #C41E3A;
    --gold: #D4AF37;
    /* ... */
}
```

### Adding Menu Items

Edit the menu sections in `index.html`:
```html
<div class="menu-item">
    <h4>Item Name</h4>
    <p class="menu-description">Description</p>
    <span class="price">€X.XX</span>
</div>
```

### Updating Images

1. Add new images to the `images/` folder
2. Update image references in `index.html`
3. Optimize images for web (recommended: max width 1920px, 80% JPEG quality)

## Credits

- **Design & Development**: Based on actual Café Kalwil Berlin branding and imagery
- **Fonts**: Google Fonts (Playfair Display, Lato)
- **Icons**: Custom SVG icons
- **Images**: Provided by café owner

## License

This website is created for Café Kalwil Berlin. All rights reserved.

## Support

For technical support or customization requests, please contact the developer.

---

**Live Site**: Coming soon on GitHub Pages
**Local Development**: `http://localhost:8000`

Enjoy exploring the virtual Café Kalwil Berlin! ☕
