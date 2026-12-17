# Knovia Tech - Backend (Python Flask + MySQL)

**1. MySQL** — use MySQL 8 / MariaDB 10.5+ or the optional Docker service in the project root.

For an existing local MySQL installation, open `database/setup_mysql_user.sql` in MySQL Workbench while connected as `root`. Replace `REPLACE_WITH_A_NEW_STRONG_PASSWORD` in both places with the same new password, then execute the script. This creates `knovia_tech` and grants the `knovia` application account access only to that database. Do not grant global `CREATE` privileges to the application account.

For Docker, run `docker compose up -d` from the project root; its database and application account are created automatically using the development credentials shown in `backend/.env.example`.


**2. Run the API** (Python 3.10+) — in PowerShell, from this folder:
```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env        # then set DB_PASSWORD to the password configured above
python -m scripts.init_db          # creates tables and sample products in the existing database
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



### MySQL connection troubleshooting (Windows PowerShell)

- `backend/.env` must be located inside the `backend` folder, beside `run.py`.
- `DB_PASSWORD` must exactly match the password set for `knovia` in MySQL Workbench. Never paste the password into chat or commit `.env`.
- If a diagnostic prints a password length of `9`, that may be the default `change-me` value rather than the value you intended. `python-dotenv` does not overwrite an existing Windows environment variable by default. To remove a stale variable from the current PowerShell window without displaying it, run `Remove-Item Env:DB_PASSWORD -ErrorAction SilentlyContinue`, then rerun the test.
- Check only whether the password is loaded; do not print its value: `python -c "from app.config import Config; print('DB user:', Config.DB_USER); print('Password loaded:', bool(Config.DB_PASSWORD)); print('Password length:', len(Config.DB_PASSWORD))"`.
- The MySQL account must match the host in the setup SQL (`'knovia'@'localhost'`). If Workbench shows a different Host, adjust the account in the setup SQL to that exact host and keep `DB_HOST` consistent with your MySQL installation.
