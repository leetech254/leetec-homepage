# Lee Tech homepage

A fast, responsive, static Lee Tech homepage. It uses plain HTML and CSS, has no application backend, database, build dependencies, secrets, or environment variables, and is ready to deploy from this repository on Vercel.

## Deploy on Vercel

Import `leetech254/leetec-homepage` in Vercel and keep the repository root as the Root Directory. Select the **Other** framework preset. Leave the Build Command empty (skip the build step); `vercel.json` sets the Output Directory to `public`. No environment variables are required.

The deployed site is `public/index.html`; its stylesheet, crawler policy, route manifest and visual assets are also inside `public/`.

## Search and sharing metadata

The chosen canonical origin is `https://leetec.xyz/`. The page includes matching canonical and `og:url` metadata, an Organization URL, Open Graph/Twitter metadata with a 1200 × 630 image served from the site, and `public/sitemap.xml`. `public/robots.txt` advertises the sitemap. Keep these absolute URLs aligned if the canonical domain changes. The homepage content is written around Lee Tech’s actual products and services, with Organization contact details and social profiles in JSON-LD.

After verifying `https://leetec.xyz/` in Google Search Console, submit `https://leetec.xyz/sitemap.xml` and inspect the homepage URL. Sitemap submission helps discovery but does not guarantee indexing or ranking. Keep the sitemap limited to canonical, indexable pages.

To connect the domain after importing the project, open the Vercel project’s **Settings → Domains**, add `leetec.xyz`, and follow the DNS records Vercel displays at your domain provider. Wait for Vercel to verify the domain and provision HTTPS. If you also add `www.leetec.xyz`, configure it to redirect to the canonical apex domain `leetec.xyz`.

## Featured destinations

- Orbit Growth: <https://orbitgrowth.co.ke/>
- LeeTec M-Pesa API and developer docs: <https://leetec.online/> and <https://leetec.online/docs>
- Lee Tech bot deployment workspace: <https://app.leetec.online/deploy>
- Lee Tech Hub: <https://app.leetec.online/>

## Contact

Contact Lee Tech on WhatsApp at <https://wa.me/254116553618>, Telegram at <https://t.me/lee_tech254_bot> (`@lee_tech254_bot`), or email <mailto:leetec.online@gmail.com>. Follow the <https://whatsapp.com/channel/0029Vb9GMft7YSd5GfsIyZ2H> WhatsApp channel: **💠 ❰ TECH - DIGITAL SOLUTIONS HUB ❱**.
