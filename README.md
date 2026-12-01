# Wishora

Wishora is a polished, frontend-only digital greeting card maker. Create a card, personalize its artwork and message, open it with the animated reveal, and save it in your browser. The app is a React and Vite static site; it does not require an API server, database, or runtime environment variables.

## Features

- Occasion explorer and eight built-in card designs.
- Five-step card creator with live preview, palettes, typography, message alignment, and reveal effects.
- Animated envelope opening with occasion-inspired particles.
- Save, edit, delete, search, filter, and sort cards using browser `localStorage`.
- Download greeting cards as PNG images.
- Share with the Web Share API where available, or copy a self-contained card link.
- Responsive layouts, accessible form labels, loading/error feedback, and an empty state.

## Technology

- React 18 and Vite
- React Router
- Framer Motion
- Lucide React
- React Toastify
- `html-to-image` for PNG downloads

## Project structure

```text
client/
  src/
    components/       Navigation, card artwork, greeting card, and footer
    pages/            Landing, creator, saved cards, shared card, and legal pages
    services/         Browser card storage and share-link encoding
    data.js           Occasion and template catalog
    styles.css        Responsive design system
  test/               Storage and share-link tests
render.yaml           Render Static Site Blueprint
```

## Local development

Requirements: Node.js 20 or newer.

```sh
npm ci --prefix client
npm run dev
```

Vite prints the local URL, normally `http://localhost:5173`. From the repository root:

```sh
npm run test
npm run build
```

The production files are written to `client/dist`.

## Local data and sharing

Saved cards are stored in the browser's local storage. They persist across refreshes in the same browser profile, but are not synchronized to other browsers or devices. Clearing the site's browser data removes those saved cards. Wishora cannot recover them; download PNG copies if you want backups.

Cards previously stored by a MongoDB-backed Wishora deployment are not transferred automatically. Export or otherwise preserve that data separately before decommissioning the old database.

Share links carry a snapshot of the card inside the URL fragment. This is a client-side link, not a server-hosted card: anyone with the complete link can view its content, links cannot be revoked, and edits made after sharing do not change an existing link. The fragment is not sent to Render as an HTTP request, but it is visible to anyone who receives or copies the URL. Base64 encoding is not encryption; do not include sensitive information. Sharing from local development creates a localhost link, so deploy the static site before sharing with other people.

## Render Static Site deployment

The repository's `render.yaml` defines one Render Static Site:

| Setting | Value |
|---|---|
| Repository | `https://github.com/Anamika-Manhas1127/wishora` |
| Root Directory | `client` |
| Build Command | `npm ci && npm run build` |
| Publish Directory | `dist` |
| Rewrite | `/*` → `/index.html` |
| Environment variables | None |

To deploy, create a new **Blueprint** in Render, connect the repository, and apply `render.yaml`. Alternatively, create a Static Site manually with the settings above. The rewrite is required for direct navigation and refreshes on routes such as `/create`, `/my-cards`, and `/card/:id`.

There is no backend service to create and no MongoDB or API URL to configure.
