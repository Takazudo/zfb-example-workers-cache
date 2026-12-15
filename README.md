# zfb Workers Cache example

An SSR recipe for Cloudflare Workers Cache with zfb. The pages return explicit
HTTP cache headers, tag cached responses with `Cache-Tag`, and expose a small
token-protected purge route.

Built on zfb 9 (`@takazudo/zfb` 9.0.3). Every route is `prerender = false` and
returns its own `Response`: `lib/http.tsx` renders the page JSX with the named
`renderToString` from `@takazudo/zfb/zudo-react/server` (zfb's owned JSX runtime —
`jsxImportSource` is `@takazudo/zfb/zudo-react`, and markup uses HTML attribute
spellings such as `class` and `charset`), prepends `<!doctype html>`, and sets the
cache headers itself. Styling is one trusted inline `<style>` in
`components/recipe-page.tsx`, so `zfb.config.ts` sets `wind: false` and no
stylesheet is built. The recipe ships no client JavaScript.

## Local run

```sh
pnpm install
pnpm dev
pnpm build
pnpm preview
```

`pnpm install` and the `zfb` commands need Node.js 26.15.0 and pnpm 12.29.0.
`.nvmrc` and CI pin Node.js 26.15.0. `package.json` sets `engines.node` to
`>=26.15.0` and `packageManager` to `pnpm@12.29.0`.

`pnpm dev` is useful for page-authoring feedback. `pnpm preview` runs the built
Worker through cf, but current local cf dev does not simulate
Workers Cache hits: repeated requests still re-render, and `Cf-Cache-Status` is
not present locally.

## Deploy

`cloudflare.config.ts` enables Workers Cache and keeps the assets binding
asset-first. The existing `PURGE_TOKEN` remains a Worker secret.

```sh
pnpm build
pnpm package:cloudflare
pnpm check:worker
pnpm exec cf deploy --prebuilt --mode production
```

Production: <https://zfb-example-workers-cache.zudolab.dev/>.
The previous custom domain remains an alias during migration.

## Routes

- `/products` sets
  `Cache-Control: public, max-age=60, stale-while-revalidate=600` and
  `Cache-Tag: products`.
- `/catalog` sets `Vary: X-Catalog-Market` and
  `Cache-Tag: products,catalog-market`, so each market header gets its own
  cached variant.
- `POST /api/purge` checks `X-Purge-Token`, calls
  `ctx.cache.purge({ tags: ["products"] })`, checks `result.success`, and
  returns JSON with `Cache-Control: no-store`.
- Non-cache dynamic responses in this example set `Cache-Control: no-store`.

## Verify a deploy

Production is <https://zfb-example-workers-cache.zudolab.dev>. The same
build is also reachable on `https://zfb-example-workers-cache.<subdomain>.workers.dev`
— useful as the zoneless control described above.

After deploy, request a cached page twice:

```sh
WORKER_URL="https://zfb-example-workers-cache.zudolab.dev"

curl -si "$WORKER_URL/products" | grep -i "cf-cache-status\\|cache-control"
curl -si "$WORKER_URL/products" | grep -i "cf-cache-status\\|cache-control"
```

The first response should be `Cf-Cache-Status: MISS`; the second should become
`HIT`. The render timestamp in the HTML should stay the same on a hit.

Verify header variants:

```sh
curl -si -H "X-Catalog-Market: jp" "$WORKER_URL/catalog" | grep -i "cf-cache-status\\|vary"
curl -si -H "X-Catalog-Market: jp" "$WORKER_URL/catalog" | grep -i "cf-cache-status\\|vary"
curl -si -H "X-Catalog-Market: eu" "$WORKER_URL/catalog" | grep -i "cf-cache-status\\|vary"
```

Purge all product-tagged entries:

```sh
curl -si -X POST \
  -H "X-Purge-Token: $PURGE_TOKEN" \
  "$WORKER_URL/api/purge"
```

The next `/products` or `/catalog` request should miss and stamp a new render
time.

## Next.js mapping

Think of `Cache-Control: public, max-age=60, stale-while-revalidate=600` as the
edge equivalent of a short ISR window. The route still renders on the first
request, then Cloudflare can serve the cached response without invoking the
Worker until it expires.

`Cache-Tag: products` plus `ctx.cache.purge({ tags: ["products"] })` maps to the
same operational idea as `revalidateTag("products")`: data changes call a purge
endpoint, and every cached response with that tag is invalidated.

The difference is that this recipe is explicit HTTP caching. There is no hidden
framework cache and no build-time pre-warming for Workers Cache; the first
request creates the entry.

## Cloudflare Cache caveats

Local Worker tests validate cache headers and purge authorization with
synthetic bindings. Actual cache hits and tag invalidation require the
Cloudflare edge and a custom domain.

## Continuous deployment (GitHub Actions)

Pull requests run build and Worker checks without production credentials.
On `main`, the Deploy workflow uses the existing repository credentials,
uploads the build artifact and smoke-tests the canonical hostname. See the
[Cloudflare setup guide](docs/cloudflare-setup.md).
