# KNOVIA TECH — Official Website

A responsive React + TypeScript + Vite company website using the selected warm cream, sage and deep burgundy brand palette.

## Full-stack setup (Python backend + MySQL)

```
knovia-tech/
├── src/ …            React + TypeScript frontend (Vite)
└── backend/          Flask API  →  MySQL
    ├── app/          routes, security, db layer
    ├── database/     schema.sql, seed.sql
    ├── scripts/      init_db.py, create_admin.py
    └── tests/        pytest suite
```

**1. MySQL** — use any MySQL 8 / MariaDB 10.5+ server, or `docker compose up -d` for a local one (see `docker-compose.yml`).
If you installed MySQL yourself, create a user once (as root):
```sql
CREATE USER 'knovia'@'localhost' IDENTIFIED BY 'change-me';
GRANT ALL PRIVILEGES ON knovia_tech.* TO 'knovia'@'localhost';
GRANT CREATE ON *.* TO 'knovia'@'localhost';   -- only needed so init_db.py can create the database; revoke afterwards if you like
```

**2. Backend** (Python 3.10+) — in PowerShell:
```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env        # then edit DB_PASSWORD and SECRET_KEY
python -m scripts.init_db          # creates database, tables and sample products
python -m scripts.create_admin --username admin --email you@example.com
python run.py                      # API on http://127.0.0.1:5000
```
(macOS/Linux: `source .venv/bin/activate` and `cp .env.example .env`.)

**3. Frontend** — in a second terminal, from the project root:
```powershell
npm install
npm run dev                        # http://localhost:5173  (proxies /api to Flask)
```
Register at `/register`, sign in at `/login`; the admin account sees an **Enquiries** button in the header.

**Run the tests:** `cd backend && python -m pytest`

**One-server production deployment:** `npm run build`, then from `backend/` run `gunicorn -w 3 -b 0.0.0.0:8000 wsgi:app` (Windows: `waitress-serve --port=8000 wsgi:app`) behind HTTPS. Flask serves the built `dist/` site and the API from the same origin. Set `APP_ENV=production`, `COOKIE_SECURE=true`, a strong `SECRET_KEY` and `TRUST_PROXY=true` (if behind a proxy) in `backend/.env`.

### API summary
| Method | Path | Notes |
|---|---|---|
| GET | `/api/health` | database check |
| POST | `/api/auth/register` · `/login` · `/logout` | cookie session |
| GET | `/api/auth/me` | current user or `null` |
| POST | `/api/auth/change-password` | logged-in users |
| GET | `/api/products` · `/api/products/<slug>` | published products from MySQL |
| POST | `/api/contact` | stores an enquiry |
| GET/PATCH | `/api/admin/enquiries[/<id>]` | admin only |

Edit products directly in MySQL (`products`, `product_features`, `product_stack`; set `is_published = 0` to hide one). Re-running `seed.sql` resets the five sample products to the values in that file.

## Included
- Home, About, Products, Product detail, Services, Technologies, Careers and Contact pages
- Responsive navigation and mobile menu
- Product cards with category/search filters
- Editable product and service data
- Contact form that saves enquiries to MySQL through the Python API (with a mailto fallback if the server is unreachable)
- Register / login / logout (secure HttpOnly cookie sessions) and an admin page for viewing enquiries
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
The form validates in the browser and again on the server, then stores the enquiry in the MySQL `enquiries` table (name, email, subject, message, IP, time). Admins read them at `/admin`. Optionally the backend also emails each enquiry to `CONTACT_NOTIFY_TO` if SMTP settings are filled in `backend/.env`. If the server cannot be reached the visitor sees a link to email you directly.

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
- Passwords are hashed with scrypt (Werkzeug); sessions are signed JWTs in an HttpOnly, SameSite=Lax cookie (Secure in production). Roles are always read from the database, never trusted from the token.
- All SQL uses parameterised queries; every input is validated server-side; request bodies are capped at 64 KB.
- Login, register and contact endpoints are rate limited per IP (in memory, per process — use a shared store such as Redis if you run many workers).
- Cross-site POSTs are rejected by an Origin check; JSON-only bodies; security headers set on every response.
- In production the app refuses to start unless `SECRET_KEY` is long and random and `COOKIE_SECURE=true`.
- Sample product/project entries are clearly marked as concepts or in development. Update statuses and claims to reflect actual delivery before launch.
- External images are sample Unsplash URLs. For production, use licensed/owned optimized images and provide suitable alt text.
- Review legal pages, privacy requirements (you now store visitor emails and enquiries), social URLs and company details before public launch.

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
