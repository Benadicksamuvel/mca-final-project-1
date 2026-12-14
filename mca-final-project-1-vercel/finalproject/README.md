# Book Inventory | MCA Final Project

Vercel-ready frontend and Node.js serverless API conversion of the original PHP/MySQL Book Inventory project.

## Current deployment mode

The app currently runs in **demo mode** so the frontend and Node.js API can be deployed before the hosted MySQL database is connected.

- Customer registration/login demo uses browser `localStorage`.
- Admin demo credentials: `admin` / `admin123`.
- Admin-published books, cart and demo checkout are browser-local.
- Checkout is a UI demonstration only. It does not process real payments.
- Browser-local demo data is not shared between devices and can be cleared by the browser.
- Do not use demo authentication for real users or production-sensitive data.

## Deploy to Vercel

1. Create a GitHub repository named `mca-final-project-1`.
2. Extract this ZIP and push the **contents** of this folder to the repository root.
3. In Vercel, select **Add New → Project**, import `mca-final-project-1`.
4. Framework preset: **Other**. Build command: leave empty. Output directory: `.`. Install command: `npm install`.
5. Deploy. The `/api/health` endpoint should return JSON showing `ok: true` and `database: "not-connected"`.

## Project structure

- `index.html`: app entry point.
- `js/app.js`: browser app and page routing.
- `api/health.js`: deployment health endpoint.
- `api/books.js`: book catalog endpoint.
- `css/`, `image/`: original styles and supplied book/logo assets.
- `books.json`: original published-book seed data.
- `setup.sql`: original MySQL schema.
- `lib/mysql.js`: prepared MySQL connection pool for later integration.
- `legacy-php/`: original PHP files retained as migration reference; Vercel does not execute these files.

## Reconnecting MySQL later

1. Provision a MySQL database reachable from Vercel (a local `localhost` database on your PC is not reachable by Vercel).
2. Run `setup.sql` against that hosted database.
3. Add the `MYSQL_HOST`, `MYSQL_PORT`, `MYSQL_DATABASE`, `MYSQL_USER`, `MYSQL_PASSWORD`, and (if required) `MYSQL_SSL` environment variables in Vercel Project Settings → Environment Variables.
4. Redeploy, then implement database-backed registration, login, user profile and book publishing in the API routes using `getPool()` from `lib/mysql.js`.
5. Replace browser-local demo auth/data only after the database-backed API is tested.

The original schema and PHP implementation are retained. The MySQL connection is deliberately not activated in this deployment build.
