# Lee Tech homepage

A fast, responsive, static Lee Tech homepage. It uses plain HTML and CSS, has no application backend, database, build dependencies, secrets, or environment variables, and is ready to deploy from this repository on Vercel.

## Deploy on Vercel

Import `leetech254/leetec-homepage` in Vercel and keep the repository root as the Root Directory. Select the **Other** framework preset. Leave the Build Command empty (skip the build step); `vercel.json` sets the Output Directory to `public`. No environment variables are required.

The deployed site is `public/index.html`; its stylesheet, crawler policy, route manifest and visual assets are also inside `public/`.

## Search and sharing metadata

The page contains meaningful, static HTML, a descriptive title and description, focused keywords, Organization structured data, a scalable SVG favicon, and Open Graph/Twitter metadata with a 1200 × 630 share image. Canonical and `og:url` tags are intentionally omitted until the final public hostname is confirmed. Once the domain is chosen, add that exact origin to the homepage's canonical and `og:url` metadata, then publish a matching sitemap entry if desired. The share image uses the public repository's `main` branch.

## Featured destinations

- Orbit Growth: <https://orbitgrowth.co.ke/>
- LeeTec M-Pesa API and developer docs: <https://leetec.online/> and <https://leetec.online/docs>
- Lee Tech bot deployment workspace: <https://app.leetec.online/deploy>
- Lee Tech Hub: <https://app.leetec.online/>

## Contact

The service enquiry links use the contact email listed on the public Lee Tech Hub: <mailto:marketpro.online.admin@gmail.com>.
