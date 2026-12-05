# PanaAfrica Logistics

Static site + Cloudflare Pages Functions for the admin picture manager.

## Deploy (free)
1. Push this folder to a GitHub repo.
2. Cloudflare dashboard > Workers & Pages > Create > Pages > Connect to Git. Build command: none. Output directory: `/`.
3. Create an R2 bucket (free tier), e.g. `panaafrica-media`.
4. Pages project > Settings > Bindings: add R2 bucket binding named `MEDIA`.
5. Settings > Variables and Secrets: add secret `ADMIN_TOKEN` (a long random string).
6. Open `https://your-site/#admin`, enter the ADMIN_TOKEN, replace pictures. Uploads go live for all visitors.
7. Optional: protect with Cloudflare Access (free) for extra security.

## Edit before launch
- `index.html`: CONFIG block (WhatsApp, email, socials) and `YOUR-DOMAIN.example` URLs.
- `robots.txt`, `sitemap.xml`: your domain.
