# E-commerce Demo (React + Node/Express)

This is a simple static e-commerce demo that uses:

- **Frontend**: React (Vite, plain JavaScript), React Router
- **Styling**: CSS (mobile-first, responsive)
- **Backend**: Node.js + Express (minimal proxy to [Fake Store API](https://fakestoreapi.com))
- **Tests**: Jest for backend only (no frontend tests)

The frontend talks only to the backend (`/api/*`). The backend proxies calls to Fake Store in runtime, but in tests all external HTTP calls are mocked.

## Folder structure

```text
./
├─ frontend/        # Vite + React app
└─ backend/         # Node/Express API with Jest tests
```

---

## Frontend

### Install & run (dev)

```bash
cd frontend
npm install   # already run by the scaffold, but safe to re-run
npm run dev
```

Then open the URL printed by Vite (typically `http://localhost:5173`).

### Build

```bash
cd frontend
npm run build
```

This outputs production assets into `frontend/dist`.

### Frontend features

- **Home / Product Listing** (`/`)
  - Fetches products from `GET /api/products` (backend).
  - Shows product image (lazy loaded), trimmed title, price, category, and an **Add to cart** button.
  - Shows a loading spinner while fetching and a friendly error message on failure.
- **Product Details** (`/products/:id`)
  - Fetches a single product from `GET /api/products/:id`.
  - Shows full image, title, category, price, and description.
  - Includes an **Add to cart** button.
- **Cart** (`/cart`)
  - Client-side cart only (no backend storage).
  - Items stored in React state and persisted to `localStorage`.
  - Quantity update (numeric input), remove item, and total price.
  - **Checkout** button opens a simple confirmation modal (no payments or real orders).
- **Header / Footer**
  - Header shows brand and a cart link with live item count.
  - Footer is simple and fixed at the bottom of the layout.
- **Routing**
  - Implemented with React Router (`react-router-dom`).

### Dev server proxy

The Vite dev server proxies API calls to the backend so the frontend can call `/api/*` without worrying about CORS:

```js
// frontend/vite.config.js
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': 'http://localhost:4000',
    },
  },
})
```

In production you would typically serve the built frontend from the same origin as the backend or configure an equivalent reverse proxy.

---

## Backend

### Install & run (dev)

```bash
cd backend
npm install
npm run dev   # starts Express on http://localhost:4000
```

### Scripts

- `npm run dev` – start Express server on port 4000.
- `npm start` – same as `npm run dev`.
- `npm test` – run Jest test suite.

### API routes

All backend routes return **JSON only**.

- `GET /api/products`
  - Proxies to `https://fakestoreapi.com/products`.
  - Returns the parsed product list.
- `GET /api/products/:id`
  - Validates `id` is numeric (non-numeric returns `400` with JSON error).
  - Proxies to `https://fakestoreapi.com/products/:id`.
  - If Fake Store returns `404`, responds with `404` and a meaningful JSON error.
- `GET /api/categories`
  - Proxies to `https://fakestoreapi.com/products/categories`.

### Error handling

Backend error handling behavior (implemented in `src/routes/products.js`):

- Upstream error with a numeric `status`:
  - `404` → `404 { error: 'Not Found' }` (or provided upstream message).
  - Other `status` codes → same status + `{ error: message }`.
- Network failures or generic errors (no numeric `status`, `code === 'NETWORK_ERROR'`):
  - Returns `503 { error: 'Upstream service unavailable' }`.
- Anything else:
  - Returns `502 { error: 'Bad gateway' }`.

Parameters (like `id`) are validated and invalid input returns `400` with a JSON error payload.

### Implementation layout

- `backend/src/app.js` – Express app factory (used by server and Jest tests).
- `backend/src/server.js` – bootstraps the HTTP server.
- `backend/src/routes/products.js` – Express routes for `/api/products`, `/api/products/:id`, `/api/categories`.
- `backend/src/services/fakeStoreClient.js` – thin wrapper around `node-fetch` that calls the real Fake Store API.

---

## Tests (backend only, Jest)

Backend tests live in `backend/tests/` and are run with Jest.

```bash
cd backend
npm test
```

### What is covered

- **Success**
  - `GET /api/products` returns a product list and calls `fakeStoreClient.getAllProducts`.
  - `GET /api/products/:id` returns a single product for a valid numeric ID.
- **Validation**
  - Non-numeric `id` (`/api/products/not-a-number`) returns `400` and does **not** call the Fake Store client.
- **404 handling**
  - If the Fake Store client rejects with `status = 404`, the route returns `404` and a JSON error.
- **Network failure**
  - If the Fake Store client rejects with `code = 'NETWORK_ERROR'`, the route returns `503` and a JSON error.
- **Upstream server error**
  - If the Fake Store client rejects with `status = 500`, the route returns `500` and a JSON error.

### Mocking strategy (important)

- All tests **mock** the Fake Store client **at the service layer**.
- Jest is configured in `backend/jest.config.js`.
- The actual HTTP client (`node-fetch`) is **never** called from tests.

Key file:

```js
// backend/tests/products.test.js
const request = require('supertest')
const createApp = require('../src/app')
const fakeStoreClient = require('../src/services/fakeStoreClient')

jest.mock('../src/services/fakeStoreClient')

// Tests then set fakeStoreClient.getAllProducts / getProductById
// to resolve or reject with controlled values.
```

This ensures tests are deterministic and offline while the real app still hits `https://fakestoreapi.com` at runtime via `fakeStoreClient`.

---

## Running everything together

1. **Start backend**
   ```bash
   cd backend
   npm run dev   # http://localhost:4000
   ```
2. **Start frontend** (in a separate terminal):
   ```bash
   cd frontend
   npm run dev   # http://localhost:5173
   ```

The frontend will fetch products and product details via the backend `/api` routes, which in turn proxy to the real Fake Store API.
