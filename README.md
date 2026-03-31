# Planting Calendar

Static client-side calendar that combines:

- daily moon phase
- approximate moon sign
- biodynamic planting focus (root, leaf, flower, fruit)
- local 7-day weather forecast via browser geolocation and Open-Meteo

## Cloudflare Compatibility

This project is already compatible with Cloudflare Pages because it uses:

- HTML
- CSS
- vanilla JavaScript running in the browser

There is no Node server, Python backend, or unsupported runtime in production. Cloudflare can serve these files directly as a static site.

## Run

From `/Users/denk/work/planting-calendar`, start any static server. Example:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

## Deploy To Cloudflare Pages

Use these settings:

- Framework preset: `None`
- Build command: leave blank
- Build output directory: `.`

This repo now includes:

- `wrangler.toml` with `pages_build_output_dir = "."`
- `package.json` for project metadata and simple local scripts
- `_headers` to keep geolocation permission scoped to your own site

If you deploy with Wrangler, the static output directory is already configured.

## Notes

- Moon phase and moon sign are calculated locally in `app.js`.
- The biodynamic guidance uses the common element-to-plant-part mapping:
  - earth signs: root
  - water signs: leaf
  - air signs: flower
  - fire signs: fruit/seed
- Seed-sowing recommendations are derived locally from:
  - biodynamic plant-part emphasis for the moon sign
  - waxing versus waning moon
  - a pause on new moon and full moon turning points
- Weather is fetched in the browser from Open-Meteo after location permission is granted.
- Forecast coverage is limited to the next 7 days, and those dates now show weather directly in the calendar cells.
