# Nimbus Backend

A minimal Express + JSON-file backend for the Nimbus POS frontend.

## Setup

```bash
cd backend
npm install
npm run dev
```

Server runs at `http://localhost:5000`.

## Endpoints

- `POST /api/auth/register` — `{ name, email, phone?, password }`
- `POST /api/auth/login` — `{ email, password }`
- `GET  /api/auth/me` — requires `Authorization: Bearer <token>`
- `GET/POST/PUT/DELETE /api/orders`
- `GET/POST/PUT/DELETE /api/tables`
- `GET/POST/PUT/DELETE /api/menu`

Mutating endpoints require the bearer token. Data is persisted in `db.json`.
