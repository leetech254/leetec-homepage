# Lee Tech homepage

A fast, responsive, static Lee Tech homepage. It uses plain HTML and CSS, has no application backend, database, build dependencies, secrets, or environment variables, and is ready to deploy from this repository on Vercel.

## Deploy on Vercel

Import `leetech254/leetec-homepage` in Vercel and keep the repository root as the Root Directory. Select the **Other** framework preset. Leave the Build Command empty (skip the build step); `vercel.json` sets the Output Directory to `public`. No environment variables are required.

The deployed site is `public/index.html`; its stylesheet, crawler policy, route manifest and visual assets are also inside `public/`.

## Search and sharing metadata

The chosen canonical origin is `https://leetec.xyz/`. The page includes matching canonical and `og:url` metadata, an Organization URL, Open Graph/Twitter metadata with a 1200 × 630 image served from the site, and `public/sitemap.xml`. `public/robots.txt` advertises the sitemap. Keep these absolute URLs aligned if the canonical domain changes.

To connect the domain after importing the project, open the Vercel project’s **Settings → Domains**, add `leetec.xyz`, and follow the DNS records Vercel displays at your domain provider. Wait for Vercel to verify the domain and provision HTTPS. If you also add `www.leetec.xyz`, configure it to redirect to the canonical apex domain `leetec.xyz`.

## Featured destinations

- Orbit Growth: <https://orbitgrowth.co.ke/>
- LeeTec M-Pesa API and developer docs: <https://leetec.online/> and <https://leetec.online/docs>
- Lee Tech bot deployment workspace: <https://app.leetec.online/deploy>
- Lee Tech Hub: <https://app.leetec.online/>

## Contact

The service enquiry links use the contact email listed on the public Lee Tech Hub: <mailto:marketpro.online.admin@gmail.com>.
