# Cloudflare: language URLs and share cards

`worker.js` serves, on bestofrobots.io:

- `/hu /en /es /de /fr /pt /zh` (with or without a trailing `/`): the same page as `/`, with its own server-side `<head>` (title, description, Open Graph and Twitter tags, hreflang, canonical, `<html lang>`), and `window.BOR_LANG='<lang>'` before any script
- `/`: unchanged behaviour (the browser language decides), English share card, x-default
- `/og-<lang>.png`: the 1200×630 share images from `og/`
- `/sitemap.xml`: the 8 URLs with hreflang alternates

All the texts live in the `META` table at the top of `worker.js`.

## Live setup (Dec 19, 2026)

bestofrobots.io and www are served by the Worker `lucky-rain-38af`, which holds the site's static files (uploaded in the dashboard). Version 9 adds `worker.js` as its main module, with an `ASSETS` binding and `run_worker_first` set to `/`, `/sitemap.xml`, `/og-*` and `/hu…/zh` (with and without `/`). Every other path is served straight from the static files. To roll back, redeploy version 8 (`ab9ebe53-beeb-442d-89ac-cb1a7fac034a`). Uploading a new folder in the dashboard keeps this code only if you upload it as a new version of the same Worker.

## Deploy

- **Pages project:** copy `worker.js` to the output folder as `_worker.js`. It serves the static files through `env.ASSETS`.
- **Separate Worker:** deploy `worker.js` and add the route `bestofrobots.io/*`. The page is fetched from the zone's origin.

## Check

```
curl -s https://bestofrobots.io/hu | grep og:
```

After that, run each URL through the LinkedIn Post Inspector (https://www.linkedin.com/post-inspector/) so that LinkedIn refreshes its cache.
