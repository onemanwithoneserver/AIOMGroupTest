# Next.js 3D Animated IT Company Website

## 1. Project overview

A modern, interactive website for an IT/software company. The home page must impress on first view and still load fast, read clearly and bring in enquiries.

| Item | Decision |
|---|---|
| Language | TypeScript (this is the JavaScript you write) |
| Framework | Next.js 16 (App Router) |
| UI library | React 19 |
| 3D | Three.js through React Three Fiber |
| Scroll animation | GSAP + ScrollTrigger |
| Styling | Tailwind CSS 4 |
| Runtime | Node.js 20.9 or later |

## 2. Technology stack (fixed)

| Package | Purpose |
|---|---|
| `next`, `react`, `react-dom` | Application, routing, SEO, rendering |
| `typescript` | Type safety |
| `three` | 3D engine |
| `@react-three/fiber` (v9, not the v10 alpha) | Three.js as React components |
| `@react-three/drei` | 3D helpers: Float, Environment, loaders |
| `@react-three/postprocessing` | Bloom glow and vignette |
| `gsap`, `@gsap/react` | Timelines, ScrollTrigger, SplitText, cleanup with `useGSAP` |
| `motion` | Hover, menu and form transitions |
| `lenis` | Smooth scrolling (`lenis/react`) |
| `tailwindcss` | Styling |
| `lucide-react` | Icons |
| `zod` | Contact form validation |

Changes from the first draft:

- `split-type` removed. GSAP's SplitText is now free and does the same job.
- `@gsap/react` added for safe cleanup in React.
- `@react-three/postprocessing` added for the glow effect.
- `zod` added for form validation.

### Who animates what

| Effect | Owner |
|---|---|
| 3D object, particles, lights, camera | React Three Fiber (`useFrame`) |
| Scroll-driven and pinned sections, headline reveal | GSAP |
| Hover, mobile menu, form states | Motion |
| Scrolling feel | Lenis |
| Marquee, simple loops | CSS |

Never let two libraries control the same element property.

## 3. Setup

The project is initialized in this directory. From `company-website`, run
`npm ci` to install the locked dependencies and `npm run dev` to start the
development server. Run `npm run lint` and `npm run build` to check the project.
The installed home page is a starter; the remaining milestones below are not
implemented yet.

The dev server prints both a local URL and a network URL. Devices on the same
network can use the network URL; the server is accessible to other devices on
your network while it is running.

The production build inlines JavaScript and CSS into `dist/index.html` rather
than creating a `dist/assets` folder. Images and other files from `public`
remain separate in `dist`.

To publish without a custom workflow, configure the repository's Pages source
as **Deploy from a branch**, selecting `gh-pages` and `/ (root)`. From this
directory, build and publish in PowerShell:

```powershell
npm run build
New-Item -ItemType File -Path dist\.nojekyll -Force
npm run deploy
```

Production builds use `/AIOMGroupTest/` as their base path and generate a
`services/index.html` entry for direct visits and refreshes, plus a `404.html`
fallback for other client-side routes.
Set `VITE_BASE_PATH` to override the production base path for another host.
Publishing replaces the site on `gh-pages` and requires GitHub push access.
GitHub Pages cannot run server-side features; a contact form that sends data
will need an external backend or a different host.

For a fresh project, the original setup commands are:

```bash
npx create-next-app@latest company-website
cd company-website
```

Choose: TypeScript, ESLint, Tailwind CSS, App Router, `src/` directory, alias `@/*`.

```bash
npm install three @react-three/fiber @react-three/drei @react-three/postprocessing
npm install gsap @gsap/react motion lenis lucide-react zod
npm install -D @types/three
npm run dev
```

## 4. Project structure

The tree below is the planned structure. The current home page uses a single
responsive `home/index.tsx` and `home/data.ts`; separate desktop and mobile
components have not been added.

```text
company-website/
├── public/
│   ├── images/  models/  textures/  videos/  icons/
├── src/
│   └── app/
│       ├── layout.tsx              # imports ./css/globals.css
│       ├── page.tsx                # renders <Home /> from ./home
│       ├── template.tsx
│       ├── not-found.tsx
│       ├── sitemap.ts
│       ├── robots.ts
│       ├── common/                 # shared by all pages
│       │   ├── components/
│       │   │   ├── layout/         Navbar, Footer, MobileMenu, CustomCursor
│       │   │   ├── providers/      SmoothScroll
│       │   │   ├── sections/       Hero, TechMarquee, About, Services,
│       │   │   │                   Portfolio, Process, WhyChooseUs, ContactCta
│       │   │   ├── three/          SceneLoader, HeroScene, CoreObject,
│       │   │   │                   ParticleField, Effects
│       │   │   ├── animations/     TextReveal, ScrollReveal, Magnetic, TiltCard
│       │   │   ├── forms/          ContactForm
│       │   │   └── ui/             Button, SectionHeading, Card
│       │   ├── content/            services.ts, projects.ts, site.ts
│       │   ├── hooks/              usePointerPosition,
│       │   │                       useReducedMotion, useDeviceTier
│       │   ├── lib/                gsap.ts, utils.ts, validation.ts
│       │   └── types/              index.ts
│       ├── css/                    globals.css, animations.css, home.css
│       ├── home/
│       │   ├── index.ts            # picks desktop or mobile
│       │   ├── desktop.tsx         # desktop layout
│       │   ├── mobile.tsx          # mobile layout
│       │   └── data.ts             # home page text and lists
│       ├── about/page.tsx
│       ├── services/page.tsx
│       ├── services/[slug]/page.tsx
│       ├── portfolio/page.tsx
│       ├── portfolio/[slug]/page.tsx
│       ├── contact/page.tsx
│       ├── contact/actions.ts
│       └── privacy/page.tsx
├── next.config.ts
├── tsconfig.json
├── package.json
└── README.md
```

`common/`, `css/` and `home/` have no `page.tsx`, so they do not become URLs. The home page stays at `/`.

### Home files

The following illustrates the alternative desktop/mobile approach. The current
implementation uses CSS breakpoints instead.

`src/app/page.tsx`

```tsx
import Home from "./home";

export default function Page() {
  return <Home />;
}
```

`src/app/home/index.ts` (no JSX in a `.ts` file, so it uses `createElement`)

```ts
"use client";

import { createElement, useSyncExternalStore } from "react";
import Desktop from "./desktop";
import Mobile from "./mobile";

const query = "(min-width: 1024px)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(query);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

export default function Home() {
  const isDesktop = useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => false, // server renders the mobile layout
  );
  return createElement(isDesktop ? Desktop : Mobile);
}
```

`src/app/home/desktop.tsx` (starter)

```tsx
import { home } from "./data";

export default function Desktop() {
  return <main><h1>{home.title}</h1></main>;
}
```

`src/app/home/mobile.tsx` (starter)

```tsx
import { home } from "./data";

export default function Mobile() {
  return <main><h1>{home.title}</h1></main>;
}
```

`src/app/home/data.ts`

```ts
export const home = {
  title: "We build software that moves your business forward.",
};
```

Desktop visitors see the mobile layout briefly before it switches. If that is noticeable, use one responsive layout with CSS instead.

## 5. Rendering rules

- Server Components by default. Add `"use client"` only where browser APIs, state or animation are needed.
- Load the 3D scene from `SceneLoader.tsx` (a Client Component) using `next/dynamic` with `ssr: false`. That option is not allowed in a Server Component.
- Keep headline and buttons as real HTML above the canvas, so they show before 3D loads and search engines can read them.
- Connect Lenis to GSAP's ticker once, in `SmoothScroll.tsx`.
- Keep home page data in `home/data.ts` and shared data in `common/content/`.

## 6. Home page design

Look: deep navy background, electric violet and cyan glow, large headlines, glass-style cards.

| # | Section | 3D / effect | Mobile and reduced motion |
|---|---|---|---|
| 1 | Navbar | Turns to frosted glass on scroll | Slide-in menu |
| 2 | Hero | Glowing wireframe core with orbit rings and particles that follow the pointer; headline reveals line by line | Fewer particles; static image if no WebGL |
| 3 | Technology marquee | Endless moving labels | Static row |
| 4 | About | Text and verified numbers fade up; counters | Final numbers shown |
| 5 | Services | Four cards that tilt in 3D with a light following the cursor | Stacked cards |
| 6 | Portfolio | Pinned horizontal scroll | Normal vertical list |
| 7 | Process | Line draws through Discover, Design, Develop, Deliver | Static timeline |
| 8 | Why choose us | Cards reveal in sequence | No movement |
| 9 | Contact call-to-action | Large glow and magnetic button | Plain button |
| 10 | Footer | Quiet, no heavy effects | Same |

Use one WebGL canvas, in the hero. Other 3D-looking effects use CSS transforms.

## 7. Performance and accessibility targets

- Largest Contentful Paint under 2.5 s, Interaction to Next Paint under 200 ms, Cumulative Layout Shift under 0.1.
- Cap pixel ratio: `dpr={[1, 1.5]}`.
- Pause the canvas when it is off screen or the tab is hidden.
- Compress GLB models and textures.
- Respect `prefers-reduced-motion`.
- Keyboard navigation, visible focus, labelled form fields, good contrast.
- Show only real statistics, clients and testimonials.

## 8. Roadmap

| Milestone | Deliverable |
|---|---|
| 1 | Project setup, routes, layout, design colours and fonts |
| 2 | Navbar and hero (HTML only) |
| 3 | 3D hero scene, particles, glow, fallback |
| 4 | Smooth scroll and text reveals |
| 5 | About, Services, Process, Why choose us |
| 6 | Horizontal portfolio |
| 7 | Contact form, footer, inner pages |
| 8 | Responsive, accessibility, SEO and performance testing |

## 9. Documentation

- https://nextjs.org/docs
- https://react.dev/
- https://threejs.org/docs/
- https://r3f.docs.pmnd.rs/
- https://gsap.com/docs/v3/
- https://gsap.com/resources/React/
- https://motion.dev/
- https://lenis.darkroom.engineering/
- https://tailwindcss.com/docs