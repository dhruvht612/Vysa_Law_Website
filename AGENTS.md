# AGENTS.md

Website for Vyas Law Professional Corporation, a one-lawyer firm in Brampton, Ontario. Client-side React app, no backend.

Read before changing things:
- `PRODUCT.md`: who the site is for, verified firm facts, what must not be claimed.
- `DESIGN.md`: the design system (a "drawing set": ivory, ink, burgundy, line drawings).
- `README.md`: run commands and the pre-launch checklist.

## Stack

React 19, TypeScript (strict, `noUnusedLocals`), Vite 8, Tailwind CSS 4 (configured in CSS, no `tailwind.config`), Motion (`motion/react`), React Router 8, React Hook Form + Zod, Lucide icons. The stack was fixed by the brief, so don't add UI libraries, shadcn, icon packs or animation libraries without asking.

## Commands

    npm run dev            # dev server (Vite refuses a second instance for this project; reuse the running one)
    npm run build          # tsc -b && vite build -> dist/ (real URLs)
    npm run build:preview  # single-file dist-preview/index.html with hash routing

There are no tests and no linter. `npm run build` is the check: it must pass with no type errors. For UI changes, look at the page in a browser at desktop and phone widths.

## Layout

- `src/data/`: all content and facts. `firm.ts` (verified firm facts), `areas.ts` (six practice areas), `articles.ts` (Insights), `routes.ts` (every route: path, title, description, hash id), `consultation.ts` (form choice labels shared with the staff area), `announcement.ts` (the notice strip; `null` hides it) and `testimonials.ts` (empty, so the home section is hidden; read its rules before adding one).
- `src/pages/`: one component per public page. `src/admin/`: the demo staff area under `/admin`.
- `src/components/`: `Header` (with the practice-areas mega panel), `Footer`, `Announcement`, `Testimonials`, `Plate` (the SVG line drawings), `blocks.tsx` and `ui.tsx` (shared blocks: `Reveal`, `Accordion`, `Checklist`, `PageHead`, `SplitSection`, `CtaBand`, `Arrow`).
- `src/lib/`: `router.tsx` (browser/hash router and the `A` link), `seo.tsx`, `siteContent.ts` (staff-editable text and images in localStorage), `analytics.ts` (optional Plausible).
- `src/index.css`: design tokens in `@theme` and the shared classes (`.wrap`, `.btn*`, `.link-draw`, `.plate`, `.field`, ...).

## Rules

**Content and law**
- Say only what is verified. Firm facts come from `src/data/firm.ts`; never hard-code a phone number, address or email in a component. Don't invent testimonials, case results, awards, statistics, years of practice or photos.
- Keep the "general information, not legal advice" notice in the footer and on the legal pages. Don't promise outcomes (Law Society of Ontario rules).
- Plain English, short sentences. The site serves anxious people, often on a phone.

**Routing**
- Internal links use `A` from `src/lib/router.tsx`, not `<a href>` or `Link` directly, so hash mode keeps working.
- A new public page needs: an entry in `src/data/routes.ts`, a `<Route>` in `src/App.tsx`, and a line in `public/sitemap.xml`. Changing an old URL also needs `vercel.json` and `public/_redirects`, kept in sync.

**Design**
- Use the tokens (`ivory`, `ink`, `burgundy`, `poche`, `stone`, `hair`, `subtle`, `muted`) and existing classes before writing new CSS. No gradients, cards, photos-as-decoration, gavels or gold.
- Small secondary text uses `text-subtle`; `text-muted` is for large text only (contrast).
- Illustrations are new `PlateKind` cases in `Plate.tsx` built with the `ln`/`fl`/`lt` helpers, not image files.
- Watermelon/shadcn blocks are references only: there is no `components.json`, and `npx shadcn add` would add radix, embla or react-icons and overwrite `index.css`. Read the source through the Watermelon MCP and rebuild the pattern with the existing classes (as was done for navigation-7, hero-32, announcement-4, testimonials-1 and cta-4).
- Motion: entrances go through `Reveal` (it respects reduced motion). Anything new must still look right with `prefers-reduced-motion`.

**Accessibility (WCAG 2.2 AA)**
- Keyboard access, visible focus (`:focus-visible` is styled; don't remove outlines), labels on every input, `aria-hidden` on decorative SVGs and icons.
- Gujarati and Hindi text uses the `.lang-gu` / `.lang-hi` classes and a `lang` attribute.

**Staff area and data**
- `/admin` runs on sample data in the browser; its sign-in is not security. Don't put real client data there. `src/admin/store.ts` is the one place to swap for a real API.
- The enquiry form posts only when `VITE_ENQUIRY_ENDPOINT` is set; analytics load only when `VITE_PLAUSIBLE_DOMAIN` is set. Never send what a visitor typed to analytics.
- Don't commit `.env` files with real values.
