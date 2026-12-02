# Sudhir Spider-Verse Portfolio v3

Personalized Next.js Pages Router site with updated GitHub repository links and SEO configuration.

## Run locally

```powershell
npm install
npm run dev
```

## SEO deployment steps

1. Deploy through Vercel. Copy the actual production URL.
2. In Vercel → Project → Settings → Environment Variables add `NEXT_PUBLIC_SITE_URL` = `https://YOUR-ACTUAL-DOMAIN.vercel.app` (no trailing slash), for **Production**.
3. Redeploy. Verify `/robots.txt`, `/sitemap.xml`, page title, Open Graph preview, and canonical URL.
4. Add and verify the public site in Google Search Console, submit `/sitemap.xml`, and inspect the home page URL.
5. The homepage uses server-rendered Next.js Pages Router metadata; `pages/sitemap.xml.js` and `pages/robots.txt.js` are runtime routes. Production `robots.txt` allows crawling only when the configured URL matches the current hostname; other environments disallow it.

## Photo

Read `PHOTO_EDIT_GUIDE.md`. Original mountain photo is unchanged in this ZIP.

## Project links

- https://github.com/sudhirmunnangi/Capstone_Projects (PyTorch code)
- https://github.com/sudhirmunnangi/Snowflake-Projects (placeholder content)
- https://github.com/sudhirmunnangi/SmartLogix (README description only)
- https://github.com/sudhirmunnangi/developer-portfolio (existing **different** template repository)

## Important Git warning

This ZIP is a **standalone v3 source tree**, not a patch for the original `developer-portfolio` repository. If you plan to use that existing repository to host the new site, back it up or create a new repository first; do not overwrite its different application without reviewing the changes.

Original inspiration/template: https://github.com/1hanzla100/developer-portfolio — review and retain applicable MIT attribution when distributing adapted source code.
