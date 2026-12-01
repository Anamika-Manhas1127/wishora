# Wishora

Wishora is an interactive digital greeting-card experience for turning personal messages into thoughtfully designed cards. This portfolio project pairs a responsive React experience with an Express REST API and MongoDB persistence.

## What it does

- Explore occasions and a small gallery of built-in design templates.
- Create cards through a five-step flow: occasion, message, template, styling, and reveal.
- Preview a card while editing, replay an envelope reveal, and download a PNG.
- Save, retrieve, update, search, filter, sort, and delete cards through the API.
- Open a read-only public card page and copy or share its unique link.
- Receive loading and success/error feedback throughout the app.

Testimonials on the landing page are sample demo content and are identified as such.

## Stack

- **Client:** React 18, Vite, React Router, Framer Motion, Lucide React, Axios, React Toastify
- **Server:** Node.js, Express, Mongoose, express-validator, dotenv
- **Database:** MongoDB

## Project structure

```text
client/
  src/
    components/       Shared navigation, cards, artwork, and footer
    pages/            Landing, creator, saved cards, public card, and 404
    services/         Axios API client
    data.js           Occasion and template catalog
    styles.css        Responsive design system
server/
  config/             MongoDB connection
  controllers/        Card CRUD handlers
  middleware/         Central API error handler
  models/             Mongoose card schema
  routes/             Validated REST routes
  server.js           Express entry point
```

## Architecture

The browser app uses React Router for the landing page, creator, saved-card dashboard, and public `/card/:id` view. The Axios service sends all card persistence operations to the Express API under `/api/cards`. Express validates create/update payloads, delegates data access to the Mongoose model, and returns JSON. MongoDB is the source of truth for saved greetings; there is no local-storage card database or mock API fallback.

Owner-only endpoints require an `x-owner-key` header. The client generates a random browser-owner key and stores only that key in local storage; the server stores its SHA-256 hash with each card. This separates cards created by different browser profiles and prevents public share-page visitors from using the public card route to edit or delete a card. Wishora does not currently have user accounts or cross-device recovery. Keep the browser profile that created the cards.

## Data model

`Card` fields:

| Field | Type | Notes |
|---|---|---|
| `recipient` | String | Required, max 80 characters |
| `sender` | String | Optional, max 80 characters |
| `title` | String | Optional, max 100 characters |
| `message` | String | Required, max 1,200 characters |
| `occasion` | String | Required; one of the supported occasions |
| `template` | String | Selected design identifier |
| `theme` | String | Selected palette |
| `font` | String | `serif`, `script`, or `sans` |
| `fontSize` | Number | 14–30 |
| `alignment` | String | `left`, `center`, or `right` |
| `animation` | String | Reveal effect preference |
| `createdAt`, `updatedAt` | Date | Mongoose timestamps |

MongoDB ObjectIds are the unique IDs used by saved-card and share URLs.

## API

All responses use JSON except successful delete (`204 No Content`).

| Method | Path | Purpose |
|---|---|---|
| `GET` | `/api/health` | API process health check |
| `POST` | `/api/cards` | Validate and create a greeting |
| `GET` | `/api/cards` | List cards; supports `search`, `occasion`, and `sort=newest\|oldest` |
| `GET` | `/api/cards/:id` | Retrieve a card for editing |
| `PUT` | `/api/cards/:id` | Validate and update a card |
| `DELETE` | `/api/cards/:id` | Delete a card |
| `GET` | `/api/cards/public/:id` | Read a greeting for the public share page |

`GET /api/cards`, `POST /api/cards`, `GET /api/cards/:id`, `PUT /api/cards/:id`, and `DELETE /api/cards/:id` require `x-owner-key`; a missing key returns `401`. Invalid IDs return `400`; cards not owned by that browser key return `404`; validation errors return `400`. Errors are handled centrally and returned with a message.

## Setup

Requirements: Node.js 20+ and a reachable MongoDB instance (local MongoDB or MongoDB Atlas).

1. Copy the root `.env.example` values into `server/.env`.
2. Set `MONGODB_URI` to your MongoDB connection string. Do not commit credentials.
3. Optionally adjust `PORT` and `CLIENT_ORIGIN` in `server/.env`.
4. Install dependencies from the project root:

   ```sh
   npm install
   npm --prefix client install
   npm --prefix server install
   ```

5. Start both development servers:

   ```sh
   npm run dev
   ```

   The frontend runs at `http://localhost:5173`, with `/api` proxied to the API on `http://localhost:5000`.

To run separately, use `npm run client:dev` and `npm run server:dev`. Build the frontend with `npm run build`; start the production API with `npm start` (from the root, after configuring `server/.env`).

Run the API access-control tests with `npm --prefix server test`.

### Environment variables

| Name | Required | Default | Description |
|---|---|---|---|
| `MONGODB_URI` | Yes | — | MongoDB connection URI |
| `PORT` | No | `5000` | Express listening port |
| `CLIENT_ORIGIN` | No | `http://localhost:5173` | Allowed browser origin for CORS |

The API exits with an explicit error if MongoDB is not configured or cannot be reached. Database-backed card behavior requires a working MongoDB connection.

## Deploy to Vercel

The root `vercel.json` builds the Vite client, serves its SPA routes, and deploys `api/[...path].js` as the Express/Mongoose serverless API. In Vercel, import this repository and keep the **Root Directory** set to the repository root. The API and frontend then share the same origin; the default client API URL (`/api`) needs no extra setting.

Add `MONGODB_URI` to the Vercel project's Environment Variables for **Production** (and Preview if you use preview deployments), using a MongoDB Atlas URI or another cloud-accessible MongoDB URI. Do not use `localhost` for a hosted deployment. Ensure your database network access permits connections from the Vercel deployment. Redeploy after setting the variable. `/api/health` checks that the function is reachable; card endpoints return `503` until MongoDB connects.

If the frontend and API are deployed separately, set the Vercel client build environment variable `VITE_API_URL` to the API's base URL (for example `https://api.example.com/api`) and configure the API's `CLIENT_ORIGIN` to the frontend origin.

## Screenshots

Screenshots can be added here after running the application in a browser.

## Future enhancements

- User accounts and private card ownership.
- Expiring or revocable share links.
- More templates, localization, and custom illustrations.
- PDF export and richer per-occasion motion effects.
- Automated API and browser tests backed by a disposable MongoDB test database.
