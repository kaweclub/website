# Kawe

The marketing site for [kawe.club](https://kawe.club), the book club app built around the Blind Reveal.

A fully static Next.js site: no backend, no database.

## Tech stack

- [Next.js](https://nextjs.org) 16 (App Router) and React 19
- TypeScript
- [Tailwind CSS](https://tailwindcss.com) 4 and [shadcn/ui](https://ui.shadcn.com) (Base UI primitives)
- [framer-motion](https://motion.dev) for animation
- [lucide-react](https://lucide.dev) and [react-icons](https://react-icons.github.io/react-icons/) for icons
- Vercel Analytics and Speed Insights (cookieless)

## Getting started

Requires Node.js 22 or newer.

```bash
npm install
npm run dev
```

The site runs at <http://localhost:3000>.

| Script | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build (also type-checks) |
| `npm run start` | Serve the production build |

## Project structure

Configuration, content and presentation are kept separate. Copy changes happen in `content/`, settings in `config/`, and components receive their content as typed props.

```text
app/              Routes (home, privacy, 404), root layout, global styles
config/site.ts    Site settings: URLs, contact, navigation, socials, routes
content/          All page copy as typed data
types/            Interfaces for config and content
lib/              Utilities and brand colour tokens
components/
  ui/             shadcn/ui primitives
  brand/          Logo, mark, Adire pattern, book stack, 3D cube background and grid-beam fallback
  common/         Shared building blocks (buttons, headings, container)
  layout/         Page shell, header, footer, mobile navigation
  motion/         Animation wrappers
  mockups/        Phone mockups (live screens inside an iPhone 17 Pro frame)
  sections/       Home page sections
  features/       Looping illustrations for the "Why Kawe" bento grid
  legal/          Policy page renderer
  walkthrough/    Interactive Blind Reveal demo (dialog)
```

## Making changes

| Change | Location |
| --- | --- |
| Links, contact email, navigation, socials | `config/site.ts` |
| Home page copy, including the FAQ, app tour, Blind Reveal demo, The name pillars and glossary hover cards | `content/home.ts` |
| Phone mockup and illustration data (club, tracker, clubs list, draft note, readers) | `content/mockups.ts` |
| Privacy notice | `content/privacy.tsx` (update `lastUpdated`) |
| Header, menu and footer labels | `content/layout.ts` |
| Section layout and styling | `components/sections/` |
| Section order | `app/page.tsx` |
| Brand colours | `app/globals.css` (`@theme`), and `lib/brand.ts` for SVG fills |
| Metadata and social preview images | `app/layout.tsx`, `app/opengraph-image.png`, `app/twitter-image.png` |

**Adding a social platform:** add it to `SocialPlatform` in `types/site.ts`, then map an icon in `components/common/SocialLinks.tsx`. The build fails if the icon is missing.

**Adding an app tour screen:** add a key to `TourScreen` in `types/content.ts`, build the phone in `components/mockups/`, register it in `components/sections/AppTour.tsx`, then add a slide in `content/home.ts`.

**Adding a policy page:** define the content with the `LegalDocumentContent` type in `content/`, then render it with `<LegalDocument>` in a new `app/<name>/page.tsx`.

## Conventions

- **Dependencies are pinned to exact versions.** Upgrade with `npm install --save-exact <package>@<version>`.
- **shadcn components:** add with `npx shadcn@latest add <component>`. The `shadcn` package is not a dependency; the styles its components need live in `app/shadcn.css`. `components/ui/button.tsx` has a custom `xl` size, so never let the CLI overwrite it.
- **Dark mode:** `next-themes` (`components/theme/`) follows the device setting until the visitor picks Light, Dark or System (navbar toggle on desktop, Appearance switch in the mobile menu). The surface colours (`cotton`, `white`, `night`, `ink-*`, `line`, `*-soft`) flip in `.dark` in `app/globals.css`. For text or fills on brand or dark backgrounds use the fixed colours `cream`, `paper`, `midnight` and `dusk`, which never flip. Wrap anything that should stay light (the phone mockups) in `theme-light`. Give indigo or deep-Osun text a `dark:` lighter shade (`adire-mist`, `osun-bright`).
- **Navbar:** `components/ui/resizable-navbar.tsx` (from Aceternity UI) is fixed to the top and shrinks into a floating pill after 100px of scroll. On phones it opens our own accessible slide-out menu (`components/layout/MobileMenu.tsx`). Pages that start with a dark hero pass `darkHero` to `PageShell` so the bar uses light text at the top.
- **App tour:** a sticky scroll adapted from Aceternity UI (`components/ui/sticky-scroll-reveal.tsx`), following normal page scroll. The phone stays pinned and swaps as each feature scrolls past; under 1024px each phone sits under its text.
- **Phone frame:** `components/ui/iphone-17-pro.tsx` is the iPhone 17 Pro outline from Eldora UI (MIT). `PhoneFrame` lays it over a live HTML screen about 270 × 524px of usable space, so keep each mockup screen within that height.
- **CTA glow:** the closing card uses Aceternity's Glowing Effect (`components/ui/glowing-effect.tsx`), recoloured to Osun and Adire. It needs `disabled={false}` to show.
- **3D background:** the cube field (`components/ui/background-cubes-grid.tsx`, from Aceternity UI) sits behind the hero. three.js loads after the page has rendered (the hero text and indigo background show first), and rendering pauses whenever the hero is scrolled out of view. Underneath sits a pure-CSS grid beam (`components/brand/GridBeam.tsx`) that shows instantly, stays if WebGL is unavailable, and is removed once the cubes fade in. Edits to the vendor file are marked `Kawe:`. Colours are in `lib/brand.ts`.
- **Motion:** animations respect the visitor's reduced-motion setting. The hero is intentionally static so it renders before JavaScript loads.
- **Accessibility:** keep the skip link, visible focus styles and touch targets of at least 44px.
- **Privacy:** the site sets no cookies. If you add a service that handles visitor data, update the privacy notice to match.

## Deployment

The site is hosted on Vercel. Every push to `main` deploys to production, and pull requests get preview deployments. Analytics and Speed Insights are enabled from the Vercel project dashboard.

## License

© Kawe. All rights reserved.
