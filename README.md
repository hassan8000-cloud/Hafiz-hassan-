# Naqsha Studio — Next.js website

A responsive CAD / technical drafting studio website built with Next.js App Router, React, Tailwind CSS, Three.js / React Three Fiber, Framer Motion and Lucide icons.

## Run locally

1. Install Node.js 18.17+ (Node 20 LTS recommended).
2. In this folder run `npm install`.
3. Copy `.env.example` to `.env.local`.
4. The supplied contact details are already configured in `lib/site.ts` and `.env.local`: WhatsApp `+92 332 7264418` (`923327264418`) and email `bin.tahir800@gmail.com`. Keep the number in international format with digits only.
5. Run `npm run dev` and open http://localhost:3000.
6. Verify a production build with `npm run build`, then run `npm start`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository at https://vercel.com/new.
3. Add `NEXT_PUBLIC_WHATSAPP_NUMBER=923327264418` and `NEXT_PUBLIC_CONTACT_EMAIL=bin.tahir800@gmail.com` under Project Settings → Environment Variables.
4. Deploy. Vercel will provide a free `*.vercel.app` address. You can try `naqsha-studio.vercel.app` if that project name is available; otherwise Vercel will let you choose an available variation. This is a free hosted subdomain, not a free custom `.com` domain. Redeploy after changing environment variables.

## Before going live

- Replace the illustrative portfolio drawings with real, approved project images. The current gallery explicitly labels all samples as DEMO PROJECT.
- Confirm that the configured WhatsApp number is registered on WhatsApp and that the email inbox is monitored.
- Add real social profile links if/when available; the current contact area intentionally does not invent profiles.
- Set a custom domain and add a final Open Graph/social share image.
- The inquiry form validates fields and opens WhatsApp with a pre-filled message. Browsers/WhatsApp do not allow a `wa.me` link to upload a local file; the form tells the customer to attach the selected file manually in the opened chat. No inquiry data is stored on a server.

## Project structure

- `app/page.tsx` — homepage route
- `app/layout.tsx` — metadata and root layout
- `app/globals.css` — responsive visual system and animations
- `components/StudioSite.tsx` — all main site sections and navigation
- `components/Scene.tsx` — lightweight 3D compass / CAD wireframe scene
- `components/Portfolio.tsx` — filterable demo portfolio and preview modal
- `components/QuoteForm.tsx` — validated WhatsApp inquiry form
- `lib/site.ts` — WhatsApp and contact configuration

The 3D canvas is dynamically imported client-side and uses a capped device-pixel ratio to keep mobile rendering lighter. The scene can be dragged to orbit; zoom and pan are disabled.


## Naqsha Studio contact configuration

- WhatsApp display number: +92 332 7264418
- WhatsApp link: https://wa.me/923327264418
- Contact email: bin.tahir800@gmail.com
- Domain plan: use Vercel's free `vercel.app` subdomain. The exact project subdomain is confirmed during deployment and may need a variation if the name is already taken.

The `.env.local` file contains the configured public contact values for local development. Do not commit `.env.local` to a public Git repository; configure the same values in Vercel Environment Variables.
