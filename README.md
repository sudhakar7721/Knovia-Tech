# Knovia Tech — Full Project

This package contains the complete existing Knovia Tech website and API. Existing pages, animations, product content, navigation, contact form, admin enquiry dashboard, and styling are retained.

## Project structure

- `frontend/` — React + TypeScript + Vite
- `backend/` — Python Flask API
- `backend/database/` — MySQL schema and seed data
- `docker-compose.yml` — optional local MySQL 8 service

## Windows quick start

### 1. Start MySQL

From the project root (the folder containing `docker-compose.yml`):

```powershell
docker compose up -d
```

Wait until the MySQL container is healthy before continuing. Docker Desktop must be installed and running.

If you use a separately installed MySQL server, first run `backend/database/setup_mysql_user.sql` in MySQL Workbench as `root` (replace its example password in both places), then set the same password in `backend/.env`. The script grants the app account access only to `knovia_tech`.

### 2. Configure and start the backend

Open Terminal 1:

```powershell
cd backend
python -m venv .venv
.\.venv\Scripts\Activate.ps1
pip install -r requirements.txt
Copy-Item .env.example .env
```

Open `backend/.env`. For the included Docker MySQL, keep these values matched to `docker-compose.yml`:

```dotenv
DB_HOST=127.0.0.1
DB_PORT=3306
DB_USER=knovia
DB_PASSWORD=change-me
DB_NAME=knovia_tech
CORS_ORIGINS=http://localhost:5173,http://127.0.0.1:5173
```

Change `SECRET_KEY` to a private random value before deploying publicly. Then initialize the database and seed products:

```powershell
python -m scripts.init_db
```

Create the admin account once (the command prompts for the password twice):

```powershell
python -m scripts.create_admin --username admin --email knoviatech@gmail.com
```

Start Flask:

```powershell
python run.py
```

Keep this terminal open. Check the database-backed health endpoint at:

`http://127.0.0.1:5000/api/health`

It should return `{"status":"ok"}`. If it returns an error, verify MySQL is running and the `DB_*` values in `backend/.env` match. For an existing MySQL installation, the `knovia` user and database must be provisioned first with `backend/database/setup_mysql_user.sql`.

### 3. Start the frontend

Open Terminal 2 in the project root:

```powershell
cd frontend
npm install
npm run dev
```

Open the exact Vite URL printed in the terminal, normally:

`http://localhost:5173`

The frontend sends `/api/*` requests through Vite's proxy to Flask at `http://127.0.0.1:5000`. Keep both terminals running.

## Registration and admin login

- Public registration: `http://localhost:5173/register`
- Login: `http://localhost:5173/login`
- Admin dashboard: `http://localhost:5173/admin`

The admin account created with `create_admin` already occupies its username and email. Do not try to register a second account using `admin` or `knoviatech@gmail.com`; that should be rejected as a duplicate. Log in with the admin credentials instead. For a public test account, register with a different username and email address.

Passwords must be 8–128 characters and must not equal the username or email. Registration is limited to 10 attempts per hour per client IP.

## Available API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/health` | Confirms Flask and MySQL connectivity |
| POST | `/api/auth/register` | Create a public user |
| POST | `/api/auth/login` | Sign in |
| POST | `/api/auth/logout` | Sign out |
| GET | `/api/auth/me` | Current signed-in user |
| POST | `/api/auth/change-password` | Change password |
| GET | `/api/products` | Published product list from MySQL |
| GET | `/api/products/<slug>` | Product details |
| POST | `/api/contact` | Save a website enquiry |
| GET | `/api/admin/enquiries` | Admin-only enquiry list |
| PATCH | `/api/admin/enquiries/<id>` | Admin-only enquiry status update |

## Run backend tests

From `backend/` with the virtual environment activated:

```powershell
python -m pytest
```

## Production build

From `frontend/`:

```powershell
npm run build
```

Then follow `backend/README.md` for running Flask with Waitress/Gunicorn behind HTTPS. Set `APP_ENV=production`, a strong `SECRET_KEY`, and `COOKIE_SECURE=true`. Never publish the development MySQL password or development secret key.
