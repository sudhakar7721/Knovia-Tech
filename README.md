# KNOVIA TECH — Official Website

A responsive React + TypeScript + Vite company website using the selected warm cream, sage and deep burgundy brand palette.

## Included
- Home, About, Products, Product detail, Services, Technologies, Careers and Contact pages
- Responsive navigation and mobile menu
- Product cards with category/search filters
- Editable product and service data
- Contact form validation (opens the visitor's email application; no data is stored)
- Page titles, descriptions, canonical URL handling, Open Graph metadata
- Favicon, robots.txt and sitemap.xml
- Custom 404 page
- Reduced-motion support and semantic labels

## Requirements
- Node.js 20.19+ or 22.12+
- npm

## Run on Windows PowerShell

```powershell
# 1. Extract the ZIP and enter the project folder
cd .\knovia-tech

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:5173).

## Production build

```powershell
npm run build
npm run preview
```

The production output is created in `dist/`.

## Customize before publishing

1. `src/data/products.ts` — product names, descriptions, features, status, image URLs, demo/docs/GitHub links.
3. `src/data/services.ts` — service descriptions.
4. `src/pages/Technologies.tsx` — technologies actually used.
5. `src/components/Footer.tsx` — replace placeholder social links with official profiles.
6. `index.html` — update the Open Graph image and company metadata if needed.
7. `public/robots.txt` and `public/sitemap.xml` — replace `www.knoviatech.com` if your final domain differs.
8. Replace sample Unsplash image URLs with approved company screenshots and optimized assets.

## Contact form behavior
The contact form validates fields in the browser and opens a prefilled `mailto:` message to `knoviatech@gmail.com`. It does **not** send mail itself or store enquiries. For a true hosted form, add a trusted form service or a backend endpoint with server-side validation, spam protection and rate limiting. Never place private API keys in frontend code.

## Environment configuration

Copy `.env.example` to `.env.local` if you want to configure the public site URL:

```powershell
Copy-Item .env.example .env.local
```

Set `VITE_SITE_URL` to the final public origin, e.g. `https://www.knoviatech.com`. Vite exposes variables prefixed with `VITE_` to browser code; never put secrets in them.

## Deploy to Vercel

1. Create a GitHub repository and push this project.
2. In Vercel, choose **Add New → Project** and import the repository.
3. Framework preset: Vite. Build command: `npm run build`. Output directory: `dist`.
4. Add `VITE_SITE_URL` in Vercel project environment variables using your final domain.
5. Deploy, then connect your custom domain under **Settings → Domains**.
6. Update sitemap and robots URLs to match the domain, redeploy, and enable HTTPS.

For client-side routes, Vercel's Vite integration generally handles SPA fallback. If your hosting provider does not, configure all app routes to rewrite to `/index.html`.

## Google Search Console
1. Verify the domain or URL prefix in Google Search Console.
2. Submit `https://YOUR-DOMAIN/sitemap.xml`.
3. Inspect key URLs and monitor indexing and Core Web Vitals.

Indexing and ranking are controlled by search engines and are not guaranteed.

## Security and production notes
- This first version is frontend-only; no login, backend, database or server-side form storage is included.
- Browser-side validation improves usability but is not a security boundary.
- HTTPS should be enabled by the hosting provider.
- If a backend is added, validate all inputs server-side, use parameterized queries/ORM, hash passwords using a modern password hashing algorithm, enforce authorization, rate-limit public endpoints and protect secrets in server-side environment variables.
- Sample product/project entries are clearly marked as concepts or in development. Update statuses and claims to reflect actual delivery before launch.
- External images are sample Unsplash URLs. For production, use licensed/owned optimized images and provide suitable alt text.
- Review legal pages, privacy requirements, social URLs and company details before public launch.

## Design palette

| Token | Hex | Use |
|---|---|---|
| Warm Cream Beige | `#E8D2B5` | Hero and brand background |
| Muted Sage Grey | `#A5A79B` | Supporting accent |
| Deep Burgundy | `#590907` | Brand, headings and primary actions |
| Warm Paper | `#F8F5EF` | Page background |
| White | `#FFFDF9` | Cards and surfaces |

Tagline: **Innovate. Develop. Transform.**


## Latest design updates

- Updated the primary burgundy brand colour to `#520b1d`.
- Grouped Products and Projects under the animated **Our Work** navigation dropdown.
- Added an animated story panel to the About page.
- Added expandable, animated feature cards to About, Services and Technologies.
- Added Cloud & Deployment and Quality & Testing to Services.
- Changed the Technologies page to show technology categories rather than individual framework and tool names.
- Updated the home-page technology ribbon to show capability categories.

## Run locally

```bash
npm install
npm run dev
```

To create a production build:

```bash
npm run build
```

## Latest visual and product updates

- Added subtle, project-related line-art watermarks on the right side of the Home, About, Products, Services, Careers and Technologies modules. These are decorative SVG icon treatments built with Lucide; no large section photographs were added.
- Kept the existing warm, light brand palette and section backgrounds.
- Changed the main navigation item from the Our Work dropdown to a direct Products link. The existing Projects page and route remain in the project.
- Added two product concepts: Knovia Flow and Knovia Insight. Existing product entries remain unchanged.
- Limited the Services directory to its first six service cards, as requested.
- Updated About section labels to “THE PRESENT” and “OUR FOUNDATION”.
- Added a subtle rotating outline to expanded feature cards and a rounded selected state to the active navigation link.

Run locally with `npm install` followed by `npm run dev`. The product card thumbnails continue to use the existing remote image approach; the new section watermarks do not depend on remote images.


## Latest changes (v2)

- Added the Knovia Tech orbital emblem as the brand logo (header, footer, login, favicon). The emblem and wordmark share one centre line.
- Removed the Projects section, page and data; `/projects` now redirects to Products.
- Login page shows only the form (Username → Password → Login) with a Register link; `/register` has Username, Email, Password, Confirm. The footer is hidden on both pages. Both forms are front-end only and send/store nothing — connect your auth provider in `src/pages/Login.tsx`.
- Watermarks keep their artwork and gain animation: rotating orbits with comets, a shine sweeping across the icon, blinking icon, twinkling sparks and a breathing glow.
- Navigation: staggered entrance, gliding hover pill, drawing underline, header condenses on scroll, staggered mobile menu.
- New scroll experience: styled scrollbar, animated top progress beam, and a back-to-top button with a live progress ring.
- All motion respects `prefers-reduced-motion`.
