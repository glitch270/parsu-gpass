# PARSU-GPass Vehicle Registry

A full-stack vehicle registry for the PARSU-GPass database. The app manages records in the `vehicles` table and their owners in `applicant_profiles`.

## Project links

- **Live application:** Add the deployed Vercel URL before submitting.
- **GitHub repository:** Add the repository URL before submitting.

## Developers

- Carl Andrie D. Torrecampo
- Danreb R. Palaypayon

## Features

- List vehicles with text search and vehicle-type filtering
- View an individual vehicle and its owner
- Add, edit, and delete vehicle records
- Validate form data in the client and again in the API
- Use mock data for UI development, or connect to the Express API and Supabase PostgreSQL database

## Technology

- React 18, React Router, and Vite
- Node.js and Express
- PostgreSQL on Supabase, accessed through `pg`
- Vercel for hosting

## Repository structure

```text
client/                    React/Vite frontend
server/                    Express API
database/
  supabase_schema.sql      Supabase PostgreSQL schema
  supabase_seed.sql        Sample applicants and vehicles
  db_project.sql           Original database project SQL
```

## Requirements

- Node.js 18 or newer and npm
- A Supabase project for database-backed use

## Database setup

1. Create a Supabase project.
2. Open the Supabase SQL Editor.
3. Run `database/supabase_schema.sql`.
4. Run `database/supabase_seed.sql` to add sample applicants and vehicles.
5. Copy the PostgreSQL connection string from Supabase. Keep it private; it is used as the server's `DATABASE_URL`.

The schema enables row-level security on the tables. The app accesses PostgreSQL through the Express server, so the database connection string must only be configured on the server and must never be exposed in frontend code or committed to GitHub.

## Run locally

Open two terminals from the repository root.

### 1. Configure and run the API

```powershell
cd server
npm ci
Copy-Item .env.example .env
```

Edit `server/.env` and set:

```dotenv
DATABASE_URL=your_private_supabase_postgresql_connection_string
CLIENT_URL=http://localhost:5173
PORT=3000
```

Start the API:

```powershell
npm run dev
```

The API will be available at `http://localhost:3000`.

### 2. Configure and run the frontend

In the second terminal:

```powershell
cd client
npm ci
Copy-Item .env.example .env
```

For the frontend to use the local Express API, set these values in `client/.env`:

```dotenv
VITE_API_URL=http://localhost:3000
VITE_USE_MOCK=false
```

Start the frontend:

```powershell
npm run dev
```

Open the URL printed by Vite, normally `http://localhost:5173`.

### Mock mode

To run the frontend without the Express API or Supabase, set `VITE_USE_MOCK=true` in `client/.env`. Mock data is held in memory and resets when the page is reloaded; it is for development and demonstrations, not persistent storage.

## API endpoints

All vehicle endpoints are prefixed with `/api/vehicles`.

| Method | Path | Purpose |
| --- | --- | --- |
| `GET` | `/api/vehicles?q=&type=` | List vehicles; optionally search and filter by type |
| `GET` | `/api/vehicles/:id` | Get one vehicle |
| `POST` | `/api/vehicles` | Add a vehicle |
| `PUT` | `/api/vehicles/:id` | Update a vehicle |
| `DELETE` | `/api/vehicles/:id` | Delete a vehicle |
| `GET` | `/api/applicants` | Get applicants for the owner selector |

The API validates vehicle data and checks that the selected owner exists before creating or updating a record.

## Deployment

Deploy the frontend and API as separate Vercel projects from this repository.

### Supabase

Run the schema and seed SQL files as described in [Database setup](#database-setup). Use the Supabase PostgreSQL connection string as the API's `DATABASE_URL`. Do not add this secret to the frontend project's environment variables.

### Express API on Vercel

Create a Vercel project with the repository's `server` directory as its **Root Directory**. Configure these environment variables in Vercel:

| Variable | Value |
| --- | --- |
| `DATABASE_URL` | Supabase PostgreSQL connection string |
| `CLIENT_URL` | Deployed frontend origin, for example `https://your-app.vercel.app` |

Set `CLIENT_URL` to the exact frontend origin so the API's CORS configuration allows the deployed app.

### React frontend on Vercel

Create another Vercel project using the same repository and set its **Root Directory** to `client`. The client uses Vite; its build command is `npm run build` and its output directory is `dist`.

Configure these environment variables for the frontend:

| Variable | Value |
| --- | --- |
| `VITE_USE_MOCK` | `false` |
| `VITE_API_URL` | The deployed API origin, without the `/api` suffix |

For example, if the API origin is `https://your-api.vercel.app`, set `VITE_API_URL` to that value; the client adds `/api` when making requests. Redeploy after changing frontend environment variables. The included `client/vercel.json` supports client-side routes on page refresh.

## Environment variable reference

| Variable | Used by | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | Server | Supabase PostgreSQL connection string |
| `CLIENT_URL` | Server | Allowed frontend origin for CORS |
| `PORT` | Server | Local API port; defaults to `3000` |
| `VITE_API_URL` | Client | API origin; defaults to `http://localhost:3000` |
| `VITE_USE_MOCK` | Client | Set to `false` to use the Express API; otherwise mock data is used |

Never commit `.env` files, database passwords, or other secrets. Use Vercel's environment-variable settings for deployed secrets.
