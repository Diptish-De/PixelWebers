# pixelwebers.

The website for PixelWebers, an independent two-partner digital creative studio based in India.
_We make digital feel different._

Next.js 16 (App Router, Turbopack, Cache Components) · React 19 · TypeScript · Tailwind CSS v4 · Motion
(form transitions only) · Lucide.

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
| `site.ts` → `founders[]` | Name, role, short bio, photo (`/public/...`), LinkedIn | A plain numbered "02" card stands in for the portrait. |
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
| `src/data/studio.ts` | Manifesto and about intro, process steps, "working with us" commitments |
| `src/data/faqs.ts` | FAQ (also emitted as FAQPage structured data) |
| `src/data/enquiry-options.ts` | Project types, INR budget ranges, timelines |
| `src/data/testimonials.ts` | Empty by design: add genuine, approved quotes only |

### Projects

The four current projects are **self-initiated concepts for fictional brands**. They carry `status: "concept"`,
and every surface labels them "Concept project". Their visuals are coded compositions
(`src/components/work/art/`), so there are no stock photos. The JPEGs in `/public/work/<slug>/`
(`cover.jpg` 2125×1462, `mobile.jpg` 1221×1528) are renders of that same coded art, served through
`next/image`. If you change a composition, re-export its JPEGs, or remove the project's `images` entry to fall
back to the live coded art.

The home grid shows each project's `cardVariant` (wide `cover` or tall `mobile` set), alternating in a
four-step zig-zag. A project's `art` key also picks its voice in the hero headline (see below), so a new
project needs a matching `.dw-<art>` style in `globals.css` to join the rotation.

To add real client work:

1. Add an entry to `projects` with `status: "client"`.
2. Put images in `/public/work/<slug>/` and reference them in `images.cover` (this replaces the coded cover)
   and `images.gallery` (images added to the case-study showcase, each with an optional `caption`).
3. If you have no coded art for it, point `art` at an existing key; the real cover takes precedence anyway.

Detail pages are generated statically from `generateStaticParams`.

### Testimonials

Nothing renders while `src/data/testimonials.ts` is empty. Add quotes there, with the client's permission, and
they appear below the "Working with us" commitments in the About section.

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
    work/              project card, case-study body, coded project art
    motion/            page transitions, scroll reveals
    ui/                buttons, config slot
    brand/             wordmark and triad
  assets/fonts/        static TTFs for the generated Open Graph image (OFL)
```

The home page is six sections: hero, selected work, services (with the process), about (manifesto, founders,
working commitments), FAQ and contact.

- **Server-first.** Sections are Server Components. Client code is limited to islands: the header, mobile
  menu, the hero word, the "start a project" buttons and the form.
- **Design tokens** live in `src/app/globals.css`: `@theme` colours and fonts, a fluid type scale (`t-hero` to
  `t-label`), and a `.theme-dark` surface (contact and footer) that resets `--bg`, `--fg`, `--line` and so on.
  Components use `bg-bg`, `text-fg` and `border-line`, so they work on either surface. The palette is warm
  paper and ink. Colour comes from the projects themselves and the red, green and blue triad in the wordmark.
- **Type.** Instrument Sans for everything, Instrument Serif for the odd accent, Archivo for the wordmark, all
  through `next/font`. Space Grotesk, Geist and Silkscreen are loaded only for the hero word and the projects'
  identity boards.

### The hero

"We make digital feel _different._" The whole hero dresses as one project after another: the last word takes the
project's typeface, and the background, text, buttons and site header take its palette together. PixelWebers itself takes the last turn, in a pixel face on paper (`sections/hero-stage.tsx`).

A new project needs two rules in `globals.css`, both keyed by its `art`: `.dw-<art>` (typeface) and
`[data-world="<art>"]` with its matching header selector (`--bg`, `--fg`, `--word`).

Each world also has its own artwork in `sections/hero-art.tsx` (styles under "HERO ART"): Aurelle's sunrise arch,
Ledgerline's bars, Halden's pots, Odd Hours' characters and the wordmark's bars in pixels. It is optional per world.

Each world also breaks in its own way (`sections/hero-transitions.ts`): Aurelle's doorway, Ledgerline's chart,
Halden's glaze, Odd Hours' blink, PixelWebers' pixels. They are `clip-path` frames played by a lead colour and then
the new scene, over an inert copy of the old one. A world without an entry simply switches.

The hero stops just short of the full screen so the start of "Selected work" shows below it.

Visitors can pause the tour or pick a project by name, which stops it there. It also waits while the names are
hovered or focused, off screen and in background tabs. Screen readers hear "different." once.

### Below the hero

Each home section has one idea, and nothing repeats another's:

- **Work** (`selected-work.tsx`): one screen, one project open and the rest as strips in their hero
  palette (`work-slider.tsx`); on phones, a row to swipe.
- **Services** (`services-stage.tsx`): a pinned 3D scene; scrolling drops one layer (identity, site, shop,
  care) per service onto a concept brand and turns the room its colour.
- **Process** (`process.tsx`): a slider grows the same five pieces from questions into a finished site
  (`process-morph.tsx`). Plays once on view.
- **Studio** (`sameness.tsx`, `studio.tsx`): a wall of identical pages with a few that turn out different, then the
  commitments as a checklist. A founder without details in `site.ts` gets a blank card.
- **FAQ** (`faq-chat.tsx`): a chat window that answers from `faqs.ts`, by tapping a question or typing (matched on each
  entry's `keywords`). It runs in the page, says it is automatic, and offers an email when nothing matches. The same
  answers are listed as plain text below it.
- **Contact** (`enquiry-form.tsx`, `enquiry-lights.tsx`): a postcard. The form is a letter with gaps to fill, and the
  wordmark on its stamp lights up as it is written.

### Motion

Deliberately small: the hero word, a gentle fade-up as sections enter (CSS, one IntersectionObserver on
`[data-reveal]`), hover states, and page transitions (React `<ViewTransition>`: project images travel from card
to case-study cover; the page itself cross-fades on the viewport-sized root snapshot). Content is hidden only
after a tiny head script confirms JavaScript is running, so the site reads fine without JS.

**Reduced motion** (`prefers-reduced-motion: reduce`): the hero stays on its first project unless a visitor picks another, reveals and
transitions are instant, and in-page scrolling jumps instead of gliding. Keyboard focus is visible throughout,
and the skip link and menu focus trap move focus correctly.
- **Partial Prefetching.** `/work/[slug]` reads `params` inside a `<Suspense>` boundary, so the shared App Shell
  stays URL-independent. Project links use `prefetch` to load the case study ahead of the click.
- **SEO.** Per-page metadata and canonicals, a generated Open Graph image, a sitemap, robots, and Organization
  plus FAQPage JSON-LD. Organization fields are emitted only once they are configured.

### Known limitations

- An unknown `/work/<slug>` shows the 404 page with `noindex`, but returns HTTP 200: with Cache Components the
  shell streams before `notFound()` runs. A [Proxy](https://nextjs.org/docs/app/api-reference/file-conventions/proxy)
  slug check can return a hard 404 if needed.
- The founders, contact details and domain are placeholders until filled in, and nothing is indexed until the domain is set.
- Browsers without View Transitions simply navigate without the animation, and browsers without
  `::details-content` open FAQ answers instantly instead of smoothly.
