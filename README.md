# GR Heartbeat — Website

Frontend-only marketing site for GR Heartbeat (health & safety training), built with React + Vite and deployed on Vercel.

Specs live in `docs/`: the build plan (`GR_Heartbeat_Implementation_Plan_v2.1.md`, primary), the colour system (`GR Heartbeat — Colour Theme.md`, overrides all colours) and the original PRD (background + data model).

## Stack

- **Vite + React 19** (JavaScript)
- **React Router** (`createBrowserRouter`, lazy-loaded pages)
- **Tailwind CSS v4** via `@tailwindcss/vite`; design tokens live in `src/styles/index.css` (`@theme`). Tailwind's default palette is removed, so only brand colours exist (`bg-blue-500` generates nothing)
- **Motion** (`motion/react`) for animation, **Lenis** for smooth scrolling (mouse/trackpad only), **lucide-react** for icons
- **Fontsource**: Montserrat (display, incl. true 800 italic) + Inter (body), self-hosted variable fonts
- **oxlint** (Vite's default linter) + **Prettier** with `prettier-plugin-tailwindcss`

## Getting started

Requires Node 20.19+ (22 or 24 recommended).

```bash
npm install
cp .env.example .env.local   # fill in keys when needed
npm run dev                  # http://localhost:5173
```

## Scripts

| Script                 | What it does                           |
| ---------------------- | -------------------------------------- |
| `npm run dev`          | Start the dev server                   |
| `npm run build`        | Production build into `dist/`          |
| `npm run preview`      | Serve the production build locally     |
| `npm run lint`         | Lint with oxlint                       |
| `npm run format`       | Format everything with Prettier        |
| `npm run format:check` | Check formatting (for CI)              |
| `npm run check:content` | Validate course/video/client data, block other providers' names in `src/`, and count TODO(client) markers (`-- --strict` for the launch gate) |
| `npm run gallery:process` | Export the client's event photos (`docs/media-src/gallery/`) to WebP and update `gallery-events.js` (needs `sharp`) |
| `npm run test:courses` | Course data-source rules: real data wins, samples never mix in, empty and production states |
| `npm run test:enquiry` | Enquiry form (links, validation, Web3Forms payload, every failure response) and learning videos. Never sends a real enquiry |
| `npm test` | Everything: lint, format check, both test suites, content check and a production build (with `check:dist`) |

## Project structure

```
src/
  assets/
    brand/        logo (cropped from docs/brand/, WebP for the app)
    placeholders/ stand-in photos until real ones arrive
  components/
    brand/        Logo, WhatsAppIcon, PulseLine, EcgDivider, EcgEdge, HeartbeatButton
    motion/       Reveal, RevealStagger, ImageReveal, Parallax, CountUp, ChromeText,
                  TiltCard, ScrollProgress, Marquee
    ui/           Button, Container, Section, Eyebrow, Heading, Accent, Card, Badge, IconRing
    providers/    MotionProvider (reduced motion), SmoothScroll (Lenis)
    layout/       RootLayout, Navbar (+ CoursesMenu, MobileMenu, MenuToggle, NavBlip),
                  FinalCta, Footer, WhatsAppFab, SkipLink, PageTransition (scroll + focus)
    dev/          SampleContentBanner (development only)
    styleguide/   helpers for the /styleguide page
    courses/      CourseCard (home), ProgrammeCard, AcceleratorCard, CourseFilters, LevelsAtAGlance,
                  AcceleratorsBand, NqfMarker; detail/ (FactsPanel, BookingBar, SectionNav…)
  data/           all copy and content: site, navigation, categories, courses.sa/uk,
                  fixtures/ (sample courses, dev only), privacy, brand, regions, styleguide,
                  gallery-events (event photos + consent; files in assets/gallery/)
  hooks/          useReducedMotionSafe, useSmoothScroll, useFocusTrap, useFabVisibility,
                  useMediaQuery, useElementSize
  lib/            courses.js (the only way to read course data), motion.js, ecg.js,
                  smooth-scroll.js, scroll-positions.js, focus.js, contact.js, icons.js, ...
    about/        AboutHero, PageNav, Story, Numbers, Milestones, People, Testimonials, Faq
    contact/      ContactPanel, WhatsAppQr, QuickActions
    gallery/      EventGallery ("Training in action"), Lightbox
    forms/        EnquiryForm, Field (+ Select), SuccessPulse
  pages/          Home, CoursesRegion, CourseDetail, About, Contact, Privacy, NotFound, Styleguide
  routes.jsx      route table
  styles/         index.css (tokens + Tailwind)
  main.jsx
vercel.json       SPA rewrite: all routes → /index.html
```

Import from `src` with the `@/` alias, e.g. `import { regions } from '@/data/regions'`.

## Design system

Open **`/styleguide`** (unlinked, `noindex`) to see every token, primitive and animation, with a floating switch to preview reduced motion. It is removed before launch (Phase 8).

- **Colours:** use the token utilities (`bg-pulse-red`, `text-navy`, `border-line`, `bg-grey-50`, ...). Red is the single action colour; keep it to about 2% of a screen.
- **Sections:** wrap page sections in `<Section tone="white | surface | monitor | red | slate">`. The tone sets the background and the colour of `Heading`, `Eyebrow` and `Accent` inside it.
- **Motion:** take easing, durations and stagger from `src/lib/motion.js`. Animate `transform` / `opacity` only. Every animated component checks `useReducedMotionSafe()` and renders static, fully visible content when motion is reduced. Use `HeartbeatButton` only in the hero and the final CTA, and keep at most one looping animation on screen.
- **Placeholders:** unknown business facts are marked `TODO(client)` in `src/data` (and in placeholder assets). Run `grep -rn "TODO(client)" src` for the open list.

## Routes

| Path                    | Page                                      |
| ----------------------- | ----------------------------------------- |
| `/`                     | Home                                      |
| `/courses/:region`      | Course list (`sa` live, `uk` coming soon) |
| `/courses/:region/:slug`| Course detail                             |
| `/about`                | About Us (`/about#enquire` redirects to `/contact#enquire`, keeping `?course=`) |
| `/contact`              | Contact + the enquiry form (`#enquire`, `?course=<slug>` preselects; no final CTA band) |
| `/privacy`              | Privacy notice (placeholder until POPIA notice) |
| `/styleguide`           | Internal design system (removed at launch) |
| anything else           | 404                                       |

## Content

All copy and course data lives in `src/data`; components never hard-code content.

### Courses

Course data is **not** taken from the old website. `courses.sa.js` holds the client's list (`docs/client/qcto_course_overview.md`): 11 QCTO skills programmes (`type: 'skills-programme'`) and 3 Workplace Accelerator tracks (`type: 'accelerator'`). Every edit to the client's wording is logged in `docs/content/course-import-notes.md`. `courses.uk.js` is empty.

- Components read courses only through `src/lib/courses.js` (`getCoursesByRegion`, `getFeaturedCourses`, `hasCourses`, ...), never by slug.
- When a region's real list is empty, development uses the sample fixtures in `src/data/fixtures/courses.sample.js`. Production builds never include them (see **Sample content and the demo build** below).
- Every course-dependent component has an empty state for when there are no courses.

### Adding a course

Add one object to `src/data/courses.sa.js`. The fields are documented in `src/data/courses.schema.js` (skills programmes need a programme code, NQF level, credits, duration range, delivery options and assessment; accelerators need `bestFor` and `modules`); the `slug` becomes the URL (`/courses/sa/<slug>`). Run `npm run check:content`: it validates every course (`validateCourse()`) and exits non-zero on errors. The dev server also warns in the console, with the slug and field.

### Sample content and the demo build

Anything that is not real, confirmed content (sample courses for an empty region, client-logo tiles, testimonials, and so on) lives only in `src/data/fixtures/*.sample.js` and is used only while `SAMPLES_ENABLED` is true (`src/lib/samples.js`): in development, or in a build made with `VITE_SAMPLE_CONTENT=true`. The amber banner at the top names everything that is sampled ("Demo preview: sample …"). Real but unconfirmed copy drafted from the client's facts goes in the real data files with `TODO(client): review`, never in a fixture.

Sample files (each used only while the real content is missing):

| Fixture | Stands in for | Marker |
| --- | --- | --- |
| `courses.sample.js` | courses for a region with none | "Sample course" |
| `clients.sample.js` | client logos (development only: hidden in demo builds) | "Client logo" |
| `testimonials.sample.js` | About testimonials (fewer than 3 real) | `gr-sample-testimonial` |
| `people.sample.js` | founder quote, founder and team (silhouette portraits) | `gr-sample-people` |
| `contact.sample.js` | Contact office hours | `gr-sample-contact` |
| `gallery-events.sample.js` + `src/assets/gallery/sample/` | the About event gallery, and two home "Areas of training" photos | `gr-sample-gallery`, `sample-*` files |

Each fixture has a unique marker string, and `npm run check:dist` (runs after every build) fails a normal production build that contains any of them, or the banner. A build with `VITE_SAMPLE_CONTENT=true` is allowed the sample markers, and only those.

**Demo deploy (Vercel):** to show the client a complete-looking site, set `VITE_SAMPLE_CONTENT=true` in the Vercel project's environment variables (Production, or a Preview branch used for the demo) and redeploy. **At launch, remove the variable and redeploy**: the build then contains no sample content and `check:dist` proves it. Locally: `VITE_SAMPLE_CONTENT=true npm run build && npm run preview`.

### Other content

- **Facts:** `src/data/site.js` holds only confirmed facts. Unconfirmed items are `null` / `[]` with `TODO(client)` and are not rendered until supplied (for example accreditations and people trained).
- **Photos:** `src/assets/photos/` (WebP, 1200 w and 800 w), with alt text in `src/data/photos.js`. All current photos are placeholders from the old site; see `MANIFEST.md` there.
- **Event gallery:** `src/data/gallery-events.js` and `src/assets/gallery/`, filled by `npm run gallery:process` from `docs/media-src/gallery/` (needs `sharp`; see `src/assets/gallery/MANIFEST.md`). Production shows consent-confirmed events only; demo builds show a sample set while there are none.
- **Videos:** `src/data/videos.js`. The three learning videos are self-hosted in `public/media/videos/` (from the client's Drive, remuxed without re-encoding) with a poster frame each in `src/assets/photos/` and a transcript shown under the player. They load only when the visitor presses play. A YouTube ID also works (`youtubeId`); with neither, the card shows "Video coming soon". Never invent an ID or a file. To replace a clip, keep the same file name, or update `media` (size and length) and its poster.
- **Clients:** `src/data/clients.js` (`{ name, logo, alt, url? }`). While it is empty, production renders no clients section; development shows neutral placeholder tiles.
- **Page copy:** `home.js`, `about.js`, `navigation.js`, `categories.js`. Drafted wording is marked `TODO(client)` for review.

### Launching the UK

In `src/data/regions.js`, change `uk.status` from `'coming-soon'` to `'live'`, then add courses to `src/data/courses.uk.js`. No new components are needed.

## Layout behaviour

- Pages render under a floating navbar; `--nav-offset` (in `index.css`) is the space it takes. Every element with an `id` gets that as `scroll-margin-top`, so `#hash` links land below the navbar.
- Route changes fade the page out and in. `PageTransition` then scrolls to the top, to the `#hash` target, or back to the saved position (back/forward and reload), and moves focus to the new page's `<h1>` for screen readers.
- A route can hide the final CTA band with `handle: { finalCta: false }` in `routes.jsx`.

## Deployment

Not deployed until Phase 8; verify locally with `npm run build && npm run preview`.

Vercel builds from `main` (production) and creates a preview URL for every branch / PR. `vercel.json` rewrites every path to `index.html`, so refreshing a deep link like `/courses/sa/evacuation-marshal` works.

Environment variables are set in the Vercel project settings; a value set there overrides the committed `.env.production`.

### Enquiry form (Web3Forms)

The form on `/contact#enquire` posts to [Web3Forms](https://web3forms.com), which emails each enquiry to the inbox its access key was created for. The key is **public by design** (it is inlined into the browser bundle) and can only send to that one inbox.

- **Production key:** `VITE_WEB3FORMS_KEY` in `.env.production` (committed). It currently sends to the Astraweb inbox for testing. **Before launch** create a key for the client's inbox (`heartbeattraining@live.com`) at web3forms.com and replace the value there (or set it in Vercel), then redeploy: Vite inlines the key at build time.
- **Local development:** put the key in `.env.local` (git-ignored). Without one, submitting shows the failure state with the email / WhatsApp fallbacks, and a dev-only note says so.
- **Guard:** `check:dist` (runs after every build) fails if the build has no key, so a form that cannot send is never deployed.
- **Failures:** a rejected, rate-limited or timed-out (15 s) request keeps the visitor's details and offers the same enquiry by email or WhatsApp, pre-filled.
