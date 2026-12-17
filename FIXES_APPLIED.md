# Knovia Tech project review and fixes

This update preserves the existing React pages, components, styles, animations, API routes, authentication, admin enquiry dashboard, database schema, and seed data.

## Improvements made

- Added `backend/database/setup_mysql_user.sql` for safely provisioning the `knovia_tech` database and the `knovia@localhost` application account from MySQL Workbench as a MySQL administrator.
- Removed the need for the application account to have global `CREATE` privileges. The app account now needs privileges only on `knovia_tech.*`.
- Updated `backend/scripts/init_db.py` to create tables and seed data only after the database exists, and to display a more actionable connection/setup error.
- Updated backend and root setup instructions to explain the separate MySQL administrator step.
- Added Windows PowerShell troubleshooting for stale `DB_PASSWORD` environment variables and clarified that secrets must stay in the local `.env` file.
- Corrected frontend README instructions and its outdated statement that login/register are front-end-only.

## Validation performed in this environment

- Python source syntax compilation: passed (`python -m compileall`).
- `package.json` and `package-lock.json` JSON/metadata consistency: passed.
- Full Python test suite: not run because Flask and the backend dependencies are not installed in this environment, and package installation could not reach the network.
- Frontend production build: not run because npm dependencies could not be installed in this environment.
- MySQL connection: cannot be tested here because this environment does not have access to the user's local MySQL server or `.env` credentials.

Run the backend tests and frontend build locally after installing dependencies, then test `/api/health` against your own MySQL server.
