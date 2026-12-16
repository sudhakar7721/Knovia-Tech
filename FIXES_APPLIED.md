# Knovia Tech — Maintenance Notes

This archive preserves the existing pages, routes, content data, components, styling, and interactions.

## Corrections made

- Fixed contact-form `mailto:` body encoding so names, email addresses, line breaks, and message text containing special characters are encoded safely and consistently.
- Added an explicit navigation target and `aria-controls` relationship to the responsive menu button.
- Ensure the desktop contact navigation link also closes the mobile navigation menu after activation.
- Consolidated the Lucide icon imports on the product detail page.

## Validation

- All TypeScript and TSX source files passed a syntax/transpile check.
- A full production build could not be run in this environment because npm dependency installation did not complete; run `npm install` and `npm run build` locally before deployment.

## Existing project features

All original routes, pages, product/project/service data, responsive styles, SEO component, and interactive feature cards are retained.
