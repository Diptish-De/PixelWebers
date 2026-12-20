# pixelwebers.

The website for PixelWebers, an independent two-partner digital creative studio based in India.
_We make digital feel different._

Next.js 16 (App Router, Turbopack, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · Motion ·
three.js (hero only, loaded on demand) · Lenis (smooth scroll) · Lucide.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build (static output)
npm run start    # serve the production build
npm run lint
```

Node 20.9 or newer. `next dev` writes to `.next/dev`, so `dev` and `build` can run side by side.

---

## Before you deploy

Nothing on the site is invented. Anything the studio hasn't decided yet is an `[INSERT …]` placeholder in
**`src/config/site.ts`**. In development, missing values show as dashed `… · site.ts` markers. In production
they are hidden, and the surrounding UI adapts: no empty links, no empty labels.

| Where | What | What happens until it's set |
| --- | --- | --- |
| `site.ts` → `domain` (or `NEXT_PUBLIC_SITE_URL`) | Production URL | Every page sends `noindex` and `robots.txt` disallows all. Canonicals and the sitemap use localhost. |
| `site.ts` → `email` | Studio inbox | Email links are hidden. |
| `site.ts` → `whatsapp` | Number with country code, e.g. `+91 98xxx xxxxx` | WhatsApp links are hidden. |
| `site.ts` → `socials[]` | Instagram, LinkedIn and Behance URLs | Social links are hidden. |
| `site.ts` → `founders[]` | Name, role, short bio, photo (`/public/...`), LinkedIn | Typographic "01" and "02" portraits are shown. |
| `site.ts` → `availability` | e.g. `{ label: "Booking projects for Q3" }` | No availability badge. Set it only when it's true. |
| `NEXT_PUBLIC_ENQUIRY_ENDPOINT` | Where the form POSTs (see below) | The form says **"Not sent yet"** and offers email, WhatsApp or copy instead. |

Copy `.env.example` to `.env.local` for the environment variables.

### The enquiry form

The form validates in the browser, then hands the enquiry to a provider (`src/lib/enquiry/`). It never
pretends a message was delivered.

- **No endpoint set:** nothing is sent. The visitor sees that clearly, with one-tap email or WhatsApp buttons
  (pre-filled with their message) and a copy option.
- **`NEXT_PUBLIC_ENQUIRY_ENDPOINT=https://…`** (Formspree, Basin, Getform, a CRM webhook) **or a relative path
  such as `/api/enquiry`:** the enquiry is POSTed as JSON. Any 2xx response shows the success state, anything
  else shows an error.

  ```json
  { "name": "", "email": "", "company": "", "projectType": "", "budget": "", "timeline": "", "message": "", "source": "pixelwebers-website" }
  ```

To use another transport (a server action, an email API), implement `EnquiryProvider` in
`src/lib/enquiry/providers.ts` and return it from `getEnquiryProvider()`.

---

## Editing content

All copy and data lives outside the components:

| File | Contents |
| --- | --- |
| `src/config/site.ts` | Brand facts, contact details, founders, socials, navigation, main CTA |
| `src/data/projects.ts` | Portfolio projects and their case-study content |
| `src/data/services.ts` | The four service pillars |
| `src/data/studio.ts` | Principles, "why us" ledger, process steps, commitments, about story |
| `src/data/faqs.ts` | FAQ (also emitted as FAQPage structured data) |
| `src/data/enquiry-options.ts` | Project types, INR budget ranges, timelines |
| `src/data/testimonials.ts` | Empty by design: add genuine, approved quotes only |

### Projects

The four current projects are **self-initiated concepts for fictional brands**. They carry `status: "concept"`,
and every surface labels them "Concept project". Their visuals are coded compositions
(`src/components/work/art/`), so there are no stock photos. The JPEGs in `/public/work/<slug>/`
(`cover.jpg` 2125×1462, `mobile.jpg` 1221×1528) are renders of that same coded art. Real image files are what
the WebGL hover effect distorts. If you change a composition, re-export its JPEGs, or remove the project's
`images` entry to fall back to the live coded art.

To add real client work:

1. Add an entry to `projects` with `status: "client"`.
2. Put images in `/public/work/<slug>/` and reference them in `images.cover` (this replaces the coded cover)
   and `images.gallery` (images added to the case-study showcase, each with an optional `caption`).
3. If you have no coded art for it, point `art` at an existing key; the real cover takes precedence anyway.

Detail pages are generated statically from `generateStaticParams`.

### Testimonials

`<Testimonials />` renders nothing while `src/data/testimonials.ts` is empty. Add quotes there, with the client's
permission, and it appears below the "What you can expect" commitments.

---

## Architecture

```
src/
  app/                 routes, metadata, sitemap, robots, manifest, OG image, icons
    work/[slug]/       case studies (params read inside <Suspense>; see note below)
  config/site.ts       single source of brand truth
  data/                content
  lib/
    config.ts          placeholder detection, site URL, mailto and WhatsApp helpers
    enquiry/           types, validation, providers, formatting
  components/
    layout/            header, mobile menu, footer
    sections/          one file per home-page section (+ small client islands)
    work/              home work rail, work index, case-study body, coded project art
    three/             the WebGL hero ("Fig. 01: live subpixels")
    motion/            intro, smooth scroll, cursor, kinetic type, image distortion, page transitions, reveals
    ui/                buttons, section label, config slot
    brand/             wordmark and monogram
  assets/fonts/        static TTFs for the generated Open Graph image (OFL)
```

- **Server-first.** Sections are Server Components. Client code is limited to islands: the header, mobile
  menu, accordions, form, the WebGL hero, the work rail and the motion components.
- **Design tokens** live in `src/app/globals.css`: `@theme` colours and fonts, a fluid type scale (`t-mega` to
  `t-label`), and two surface themes (`.theme-dark`, `.theme-light`) that set `--bg`, `--fg`, `--line` and so
  on. Components use `bg-bg`, `text-fg` and `border-line`, so they work on either surface. The palette is
  near-black "void" and warm "bone", with the red, green and blue of a screen subpixel as the only accents.
- **Type.** Archivo (variable, with a width axis from 62 to 125) for display, Geist for text, Geist Mono for
  labels, all through `next/font`. Kinetic headlines stretch individual letters along the width axis near the
  cursor.

### Motion

| Piece | Where | Notes |
| --- | --- | --- |
| Loader | `motion/preloader.tsx`, `motion/loader-script.ts` | A counter and a grid of RGB tiles on every full page load. Plain HTML plus an inline script, so it counts from the first paint, not after hydration. It tracks real progress (fonts, the parsed page) and is capped at a few seconds. The full intro plays once per browser session (`sessionStorage`) and waits for the hero's first 3D frame; later loads get a quick version that doesn't. |
| WebGL hero | `three/hero-scene.tsx`, `three/hero-gl.ts` | three.js is imported statically, so it downloads with the home page's first scripts instead of after hydration (other pages never load it). Named three.js imports let the bundler drop what the scene doesn't use, shaders compile off the main thread (`compileAsync`), and phones render at 30fps with lighter geometry. Pauses off screen and in background tabs, caps the pixel ratio, and falls back to a CSS subpixel pattern without WebGL. |
| Smooth scroll | `motion/smooth-scroll.tsx` | Lenis. Native scroll stays the source of truth, so sticky positioning and find-in-page still work. In-page links go through `scrollToId`, which also moves focus. |
| Cursor | `motion/cursor.tsx` | Dot and trailing ring, shows "View" or "Next" over projects. Mouse and trackpad only. |
| Image distortion | `motion/distort-image.tsx` | A short-lived WebGL layer while a project image is hovered: at most one extra GL context at a time. |
| Work rail | `work/work-rail.tsx` | Pinned horizontal scroll on large screens, a vertical list otherwise. |
| Page transitions | `motion/page-transition.tsx` | React `<ViewTransition>`. Project images morph from card to case-study cover. The page animation runs on the root snapshot, which is always viewport-sized, so long pages are never captured at full height. |

Scroll reveals are CSS, driven by one IntersectionObserver (`[data-reveal]`). Content is hidden only after a tiny
head script confirms JavaScript is running, so the site reads fine without JS.

**Reduced motion** (`prefers-reduced-motion: reduce`): the loader shows without movement and leaves without the falling tiles, no Lenis (native scrolling), no custom cursor,
no image distortion and no pinned rail. The hero renders a single still frame, and transitions are instant.
Touch devices never get the cursor or the distortion. Keyboard focus is visible throughout. The skip link,
menu focus trap and in-page links all move focus correctly.
- **Partial Prefetching.** `/work/[slug]` reads `params` inside a `<Suspense>` boundary, so the shared App Shell
  stays URL-independent. Project links use `prefetch` to load the case study ahead of the click.
- **SEO.** Per-page metadata and canonicals, a generated Open Graph image, a sitemap, robots, and Organization
  plus FAQPage JSON-LD. Organization fields are emitted only once they are configured.

### Known limitations

- An unknown `/work/<slug>` shows the 404 page with `noindex`, but returns HTTP 200: with Cache Components the
  shell streams before `notFound()` runs. A [Proxy](https://nextjs.org/docs/app/api-reference/file-conventions/proxy)
  slug check can return a hard 404 if needed.
- The founders, contact details and domain are placeholders until filled in, and nothing is indexed until the domain is set.
- The motion work was checked in headless Chrome with software WebGL (SwiftShader), not on real GPUs. Before
  launch, check the WebGL hero and page transitions on real devices: a low-end Android phone, an iPhone in
  Safari, and Firefox. Browsers without View Transitions simply navigate without the animation.
