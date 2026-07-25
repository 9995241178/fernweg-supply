# Fernweg Supply — Capstone Storefront

A small e-commerce product catalog built to demonstrate a modular
frontend, client-side routing, asset optimization, and a deployable
production build. Stack: React 18 + Vite + React Router 6, no backend
required (product data is a static module, cart persists to
localStorage).

## Architecture

```
src/
  main.jsx              entry point: mounts <App> inside BrowserRouter + CartProvider
  App.jsx                route table, lazy-loaded pages, Suspense boundary
  context/CartContext.jsx  global cart state (useReducer + localStorage)
  data/products.js         product catalog (swap for a fetch() call to go live)
  components/
    Navbar.jsx             sticky nav, active-link styling, live cart count
    ProductCard.jsx         catalog grid tile
    Loader.jsx              route-transition fallback
  pages/
    Home.jsx                hero + intro (lightest chunk, loads first)
    Catalog.jsx              filterable grid, category filter synced to the URL
    ProductDetail.jsx        single product view, add-to-cart
    Cart.jsx                 line items, quantity controls, subtotal
    NotFound.jsx             404 route
```

**Why this shape:** each page is a self-contained module with a single
job, so a change to `Cart.jsx` can't accidentally touch `Catalog.jsx`.
Shared state (the cart) lives in one context provider at the root
instead of being threaded through props or duplicated per page.

## Client-side routing

`react-router-dom` handles all navigation with no full-page reloads:

- `/` — home
- `/catalog?category=Shelter` — catalog, with the active filter kept in
  the URL's search params so a filtered view is a shareable link
- `/product/:id` — product detail
- `/cart` — cart
- any other path — 404

Every page component is wrapped in `React.lazy()` (see `App.jsx`), so
each route ships as its own JS chunk. The home page's initial download
doesn't include the catalog or cart code until the visitor actually
navigates there.

## Asset & build optimization

- **Code splitting** — per-route lazy chunks, plus a separate `vendor`
  chunk (react/react-dom) and `router` chunk, so a page-code change
  doesn't invalidate the framework cache (`vite.config.js`).
- **Image loading** — catalog and cart images use `loading="lazy"`;
  the detail page's hero image uses `loading="eager"` since it's above
  the fold. Explicit `width`/`height` on grid thumbnails prevents
  layout shift while images load.
- **Compression** — the build pre-generates `.gz` and `.br` versions of
  every asset (`vite-plugin-compression`), so static hosts that support
  precompressed assets skip doing it at request time.
- **Minification** — handled by Vite/Rollup's default production build
  (esbuild minify, tree-shaking, CSS code-splitting per route).
- **Caching** — `Cache-Control: immutable` on hashed `/assets/*` files
  in all three deploy configs, since a content-hash filename means the
  file's contents never change under that name.
- **Bundle inspection** — `npm run analyze` produces
  `dist/stats.html`, a visual treemap of what's in the bundle, useful
  for catching an accidental heavy dependency before shipping.

## Running locally

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build -> dist/
npm run preview   # serve the production build locally
npm run analyze   # production build + bundle-size report at dist/stats.html
```

## Deploying

The production build is a static `dist/` folder — any static host
works. Config files for the three most common ones are included so no
manual dashboard setup is required beyond connecting the repo.

### Vercel
1. Push this project to a GitHub/GitLab repo.
2. In Vercel: **New Project → Import** the repo.
3. Framework preset: **Vite** (auto-detected). Build command
   `npm run build`, output directory `dist` — both already set in
   `vercel.json`, which also adds the SPA rewrite so `/product/p-101`
   works on a hard refresh, not just client-side navigation.
4. Deploy. Every push to the connected branch redeploys automatically.

### Netlify
1. Push the repo, then in Netlify: **Add new site → Import an existing
   project**.
2. Netlify reads `netlify.toml` automatically — build command
   `npm run build`, publish directory `dist`, plus the `/* -> /index.html`
   redirect needed for client-side routes.
3. Deploy.

### Render
1. Push the repo, then in Render: **New → Static Site**.
2. Render reads `render.yaml` — build command `npm ci && npm run build`,
   publish path `dist`, with the SPA rewrite rule included.
3. Deploy.

In all three cases, the SPA rewrite is the part that's easy to forget
and breaks routing the moment someone reloads `/cart` directly or
shares a `/product/:id` link — it's set up here so that's already
covered.

## Notes / next steps

- `data/products.js` is static by design (zero backend, zero
  network calls, works in any static preview). To go live against a
  real product database, swap the `PRODUCTS` export for a `fetch()` in
  a small data-loading hook — the rest of the app (routing, cart,
  filtering) doesn't need to change.
- Checkout is intentionally disabled (`disabled` button in `Cart.jsx`)
  — wiring a real payment provider is out of scope for the catalog
  capstone but the cart state is already structured to hand off
  `items` + `subtotal` to one.
