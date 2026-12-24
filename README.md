# fahrul-profile

Personal site for Fahrul Irsyad Fianto, frontend developer.

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # outputs dist/, static, deploy anywhere (Vercel, Netlify, GitHub Pages)
```

## What is in here

- **Ruler scrollbar** (`src/components/Ruler.tsx`): the native scrollbar is hidden and replaced by a measuring rule.
  Ticks swell around the needle like a magnifier (stronger when you scroll faster), the readout rolls like an odometer,
  section marks double as navigation, and the whole rail can be clicked or dragged, with touch too.
- **Smooth scroll**: Lenis on wheel and trackpad, native momentum on touch, all driven by GSAP's ticker so
  ScrollTrigger and the ruler read the same frame (`src/lib/scroll.ts`). `prefers-reduced-motion` turns smoothing off.
- **Hero**: the name measures itself (live width in px), letters get heavier near the pointer (variable font),
  and a crosshair shows the cursor coordinates. On touch a slow weight wave runs instead.
- **Work**: each case study ships an interactive miniature with fictional data:
  hospital billing with a duplicate-submit guard and NIK masking, an omnichannel ticket queue with Agent/Admin RBAC,
  and a plant cart whose payment payload you can inspect.
- **Path**: a to-scale career timeline, pinned and scrolled horizontally on desktop, vertical on mobile.

- **Lab** (`/lab/`, source in `src-lab/`): a snapshot of the invitation animation lab with every personal detail
  replaced by fictional data (couple "Alya & Raka", 18 Sep 2027, Kota Batu, dummy accounts, "A&R" seal).
  The music is an original loop synthesised for the lab (`public/lab-audio/`). Card previews in `public/lab-shots/`
  are screenshots of these demos. **Do not copy files from the real invitation lab into `src-lab/` without
  anonymising them again**: check names, dates, addresses, accounts, Instagram handles and the seal monogram.
- **Apps in the Lab** (`src/components/LabApps.tsx`, copy in `labApps`): Exspend and Sedapur, one screen per
  feature in `public/lab-shots/apps/`. Both are private apps: the screens come from local copies filled with
  made-up data. **Never screenshot the real instances for this.**
- **Off court**: a to-scale badminton court you can rally on. Best rally is kept in localStorage.
- **/now/**: a now page. Entries live in `now` inside `src/data/profile.ts`; empty ones are hidden.

- **Two languages**: EN/ID toggle in the nav. First visit follows `?lang=`, then the saved choice, then the
  browser language. Copy is written as `{ en, id }` (type `T` in `src/lib/i18n.tsx`) and read with `useT()`.
  The lab itself stays in Indonesian, like a real invitation.
- **Light / dark mode**: the disc next to the language toggle (or "dark" in the palette). The choice is
  saved; until then the site follows the system setting, live. `src/loader/theme.html` sets
  `html[data-theme]` before the first paint so there is no flash, and `src/lib/theme.ts` handles the toggle:
  the new theme spreads out from the button as a circle (View Transitions), with every transition muted for
  that frame so no colour lags behind. All colours come from the tokens at the top of `global.css`; the only
  fixed ones are the receipt paper, the phone frames and the colophon swatches, which are objects, not theme.
- **/colophon/**: type, colour, design decisions and stack. The Uses part appears once `uses` in
  `src/data/profile.ts` has items.
- **Link previews**: `npm run og` renders `public/og/*.png` from `scripts/og/template.html`.
  Set `VITE_SITE_URL` in `.env` to the deployed domain so `og:image` URLs become absolute.
- **Preloader** (`src/loader/preloader.html`, inlined into each page by `vite.config.ts`): the ruler
  calibrates 000 to 100, then the sheet parts along the tape. Once per session, CSS-only motion, skipped with
  reduced motion.
- **Command palette**: Ctrl/⌘ + K (or the key hint in the nav) jumps to any section, case study or page,
  copies the email, switches language and theme. Sections show where they sit on the ruler.
- **404** (`404.html`): "off the scale", the needle runs past 100 and falls off. Static hosts (Vercel,
  Netlify, GitHub Pages) serve it for unknown paths; `npm run dev` and `npm run preview` do the same.

## Editing content

All copy lives in `src/data/profile.ts` (roles, case studies, archive, toolkit, links).

Fonts are self-hosted through Fontsource: Geist, Geist Mono, Instrument Serif (all SIL OFL).
Plant illustrations are hand-written SVG in `src/components/demos/PlantArt.tsx`.
