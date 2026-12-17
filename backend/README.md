# Knovia Tech - Backend (Python Flask + MySQL)

**1. MySQL** — use any MySQL 8 / MariaDB 10.5+ server, or `docker compose up -d` (run in the project root, see `docker-compose.yml`) for a local one.
If you installed MySQL yourself, create a user once (as root):
```sql
CREATE USER 'knovia'@'localhost' IDENTIFIED BY 'change-me';
GRANT ALL PRIVILEGES ON knovia_tech.* TO 'knovia'@'localhost';
GRANT CREATE ON *.* TO 'knovia'@'localhost';   -- only needed so init_db.py can create the database; revoke afterwards if you like
```

**2. Run the API** (Python 3.10+) — in PowerShell, from this folder:
```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env        # then edit DB_PASSWORD and SECRET_KEY
python -m scripts.init_db          # creates database, tables and sample products
python -m scripts.create_admin --username admin --email you@example.com
python run.py                      # API on http://127.0.0.1:5000
```
(macOS/Linux: `source .venv/bin/activate` and `cp .env.example .env`.)

**3. Frontend** — open the `frontend` folder and follow its README (`npm install`, `npm run dev`). Register at `/register`; the admin account sees an **Enquiries** button in the header.

**Run the tests:** `python -m pytest`

**One-server production deployment:** build the frontend (`npm run build` in `frontend`), then from this folder run `gunicorn -w 3 -b 0.0.0.0:8000 wsgi:app` (Windows: `waitress-serve --port=8000 wsgi:app`) behind HTTPS. Flask serves the built `dist/` site found at `FRONTEND_DIST` and the API from the same origin. Set `APP_ENV=production`, `COOKIE_SECURE=true`, a strong `SECRET_KEY` and `TRUST_PROXY=true` (if behind a proxy) in `.env`.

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

