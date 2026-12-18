# Vyas Law website (redesign)

React 19, TypeScript, Vite, Tailwind CSS 4, Motion, React Router, React Hook Form and Zod.

## Run it

    npm install
    npm run dev          # local development
    npm run build        # production build to dist/ (browser routing, real URLs)
    npm run build:preview  # one self-contained file at dist-preview/index.html (hash routing)

## Before it goes live

- **Enquiry form.** It does not send anything until `VITE_ENQUIRY_ENDPOINT` points at a service
  that accepts the JSON it posts (see `.env.example`). Without it, the form prepares a message
  the visitor can copy or open in their email app, and says so. Pick the endpoint and where the
  enquiries land before launch.
- **Redirects.** `vercel.json` and `public/_redirects` map the old URLs (`/about-us/`,
  `/service/...`, `/category/...`) to the new ones. Use whichever matches the host.
- **Domain.** Canonical URLs, the sitemap and `robots.txt` assume `https://www.vyaslaw.ca`.
- **Firm review.** The articles, FAQ answers, "what this covers" lists, privacy policy and legal
  notice are drafts written from general knowledge of Ontario law. Trupti Vyas should read and
  correct them before publication. Nothing here is a testimonial, statistic or award.
- **Land transfer tax rates.** The estimator at `/resources/closing-costs` uses the Ontario and
  Toronto rates in `src/lib/closingCosts.ts` (checked December 2026; Toronto raised its brackets over $3 million on April 1, 2026). Confirm them against the official
  pages linked there before launch and whenever either government changes them, then run
  `node --experimental-strip-types scripts/check-closing-costs.ts`.
- **Process guides.** The "How it usually goes" steps in `src/data/areas.ts` are general drafts,
  like the FAQ answers. Trupti Vyas should review them.
- **Booking link.** Set `VITE_BOOKING_URL` to the firm's own scheduling page (Cal.com, Calendly,
  Microsoft Bookings) to offer "Pick a consultation time" after a request. Leave it empty to hide it.
- **Announcement strip.** Set `announcement` in `src/data/announcement.ts` for real notices only (holiday hours,
  a closure). Each notice needs a new `id`; it can expire with `until`. It is `null`, so nothing shows.
- **Testimonials.** `src/data/testimonials.ts` is empty, so the home page section is hidden. Add only a client's own
  words with written consent (the `consentOn` date) and the firm's approval. Never write or paraphrase one.
- **Portrait.** There is no photograph. Add one on the attorney page and the home page when the
  firm has an approved image.
- **Email routing.** The old site published info@vyaslaw.ca in its footer but linked to
  trupti@vyaslaw.ca. This site shows info@vyaslaw.ca; confirm which inbox is monitored.

## Where things are

- `src/data/` holds every fact, practice area and article. Edit copy there.
- `src/components/Plate.tsx` holds the seven line drawings.
- `src/index.css` holds the design tokens (`@theme`) and shared classes.
- `DESIGN.md` describes the design system.

## Staff area (demo)

`/admin` is a staff area: overview (new, follow-ups due, requests waiting for a time, recent activity), enquiries
(status, area and text filters, bulk actions with a confirm step, a detail panel with follow-up date, consultation
time, internal notes and a history of every change), appointments (waiting, upcoming, past, plus the booking page
from `VITE_BOOKING_URL`), article editor and settings. Statuses: New, Contacted, Consultation scheduled, In progress,
Closed. The staff area is loaded as its own chunk, so public visitors never download it. It runs on **sample data** in the browser, and the sign-in screen is a demo
entry, not security. Before it holds real client information it needs a server: real
authentication, a database for enquiries and the enquiry endpoint above. `src/admin/store.ts` is
the single place to swap for API calls. The admin routes are `noindex` and disallowed in `robots.txt`.

## Analytics

`/admin/analytics` shows **sample numbers** for layout. For real visit counting, set
`VITE_PLAUSIBLE_DOMAIN` (for example `www.vyaslaw.ca`) at build time: the site then loads Plausible,
which is cookieless, and records page views, phone-number clicks and which form step was reached
(never what was typed). The privacy policy text updates itself to say so. The admin charts still
need to be connected to Plausible's Stats API (server side, because it needs a key).

## Site editor

`/admin/site` lets staff swap three pictures (home page, attorney portrait, office) with alt text and
a focal point, and edit four pieces of wording. Pictures are checked (JPEG, PNG or WebP only), shrunk
to 1,600 px and stored with the text in the browser (`src/lib/siteContent.ts`). For edits to reach
every visitor, replace that store with calls to an upload API and a database or CMS.
