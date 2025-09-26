# TODO: Security, Performance, and UX Improvements for NGO Website

## Security Improvements
- [ ] Create .env file with environment variables for secrets (Google Form URLs, Paystack key, reCAPTCHA site key)
- [ ] Update .gitignore to include .env
- [ ] Update src/components/Contact.jsx: Replace hardcoded values with env vars, add input validation using src/utils/validation.js, integrate reCAPTCHA v3, add error handling
- [ ] Update src/components/EnhancedDonation.jsx: Replace hardcoded values with env vars, enhance validation, add reCAPTCHA, improve error handling
- [ ] Run npm audit and fix vulnerabilities in package.json
- [ ] Wrap app in ErrorBoundary in src/main.jsx or src/App.jsx

## Performance Improvements
- [ ] Update vite.config.js: Add sourcemap false, enhance rollup options for better chunking, enable terser minification
- [ ] Optimize images in public/images/: Compress and convert to WebP where possible
- [ ] Implement lazy loading: Ensure LazyImage component is used in image-heavy components (Hero.jsx, ImpactGallery.jsx, etc.)
- [ ] Add lazy loading to routes/pages using React.lazy and Suspense
- [ ] Create and register service worker (public/sw.js) for caching in src/main.jsx

## UX/SEO/Accessibility Improvements
- [ ] Update index.html: Change title, add meta tags (description, Open Graph, Twitter cards), update favicon
- [ ] Integrate SEO: Ensure SEOHelmet is used in App.jsx and pages for dynamic titles
- [ ] Create public/robots.txt
- [ ] Create public/sitemap.xml
- [ ] Add accessibility improvements: ARIA labels/roles in forms, alt texts on images, keyboard navigation
- [ ] Integrate Google Analytics 4 in src/main.jsx
- [ ] Add global loading spinner using LoadingSpinner.jsx in routes
- [ ] Improve error pages (e.g., 404) in App.jsx

## Followup Steps
- [ ] Install new dependencies if needed (e.g., react-google-recaptcha, dompurify)
- [ ] Test changes: Run npm run build, launch browser, check forms, Lighthouse audit
- [ ] Deploy suggestions: Add headers for CSP, HSTS on hosting platform
