# Forge & Form Equipment — brochure concept demo

Fiction brand brochure site for a construction / heavy-equipment company. Built as a portfolio concept demo (not a real client).

**Stack:** Next.js (App Router) · TypeScript · Tailwind CSS

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Home — full-bleed industrial hero |
| `/about` | Company story & principles |
| `/services` | Services & products overview |
| `/projects` | Sample project narratives |
| `/contact` | Enquiry form (mailto + console log) |

## Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

Production build check:

```bash
npm run build
npm start
```

## Deploy on Vercel (Hobby)

1. Sign in at [vercel.com](https://vercel.com) and open **Add New… → Project**.
2. Choose **Import Git Repository** and select this repo (`SwapneelRay/construction-brochure-demo`).
3. Framework Preset: **Next.js** (auto-detected). Leave build settings as defaults:
   - Build Command: `next build` / `npm run build`
   - Output: Next.js default
4. Click **Deploy**.
5. After the first deploy succeeds, optional: set a custom domain in Project → Settings → Domains.

No environment variables are required for this demo.

## Concept note

Footer and copy label this as a **concept demo / fiction brand**. Contact submissions open a `mailto:` draft and `console.log` the payload — there is no server-side form handler.
