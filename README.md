# erfan-motors-app
## SEO / GEO site (upgrade 5)
- Generated daily by `.github/workflows/seo-daily.yml` from the public feed `GET /v1/seo` with `seo/gen_seo.js` (bundled from `newbot/scripts/gen_seo.ts`), validated by `seo/validate_seo.py`.
- Sections: `/cars/` (model + brand pages), `/cities/`, `/budget/`, `/compare/`, `/guides/`, `/dealers/` (opt-in `/myshop on`), `about.html` (methodology), `llms.txt`, `sitemap.xml`.
- Google Search Console: fill `seo.config.json` (`gsc_meta`, or `gsc_html_file` + `gsc_html_content`), then run the workflow (Actions → Daily SEO pages → Run workflow).
- Manual rebuild: `deno run --allow-net --allow-read --allow-write --allow-env seo/gen_seo.js --url https://iywzsnpjjjpmhvvcmjjx.supabase.co/functions/v1/erfan-bot/v1/seo .`
