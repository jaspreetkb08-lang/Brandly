# Brandly

A dark obsidian editorial landing page for **Brandly**, an independent brand and digital studio. Built with React, TypeScript, Vite, and Tailwind CSS.

## Features

- **Sticky glass navbar** with pill section navigation, responsive mobile drawer, and Sign Up / Log In actions
- **Asymmetric editorial hero** with a framed showreel video (play/pause and mute/unmute controls) and studio metrics
- **Infinite client marquee** featuring partner wordmarks and sectors (pauses on hover)
- **Manifesto & approach section** (`#about`) highlighting studio principles
- **Interactive capabilities explorer** (`#features`) with clickable disciplines showing timelines, deliverables, and outcomes
- **Selected work showcase** (`#work`) with interactive case-study preview modals
- **Pricing matrix** (`#pricing`) with a Fixed Project / Monthly billing toggle
- **FAQ accordion** (`#faq`) and closing conversion banner (`#help`)
- **Auth & project inquiry modal** wired to header CTAs, tier buttons, and `#signup` / `#login` URL hashes

## Tech Stack

- [React 18](https://react.dev/) & [TypeScript](https://www.typescriptlang.org/)
- [Vite 6](https://vite.dev/)
- [Tailwind CSS 3](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/) icons
- Google Fonts: `Syne`, `Inter`, and `JetBrains Mono`

## Getting Started

```bash
npm install
npm run dev
```

Because `base` is configured as `'/preset-sites/brandly/'` in `vite.config.ts`, the dev server runs at:

```text
http://localhost:5173/preset-sites/brandly/
```

To serve at the root path (`/`) instead, change `base` in `vite.config.ts` to `'/'`.

### Available Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Copies `index.source.html` to `index.html` and starts the Vite dev server |
| `npm run build` | Builds the production bundle and copies `dist/` contents to the project root |
| `npm run preview` | Previews the built site locally |
| `npx tsc --noEmit` | Runs TypeScript type-checking |

> **Note:** Both `npm run dev` and `npm run build` overwrite `index.html` from `index.source.html`. Make any HTML head or font changes in `index.source.html` so they persist.

## Project Structure

```text
brandly/
├── index.source.html            # Source HTML template (fonts & metadata)
├── tailwind.config.js           # Custom obsidian/volt palette, fonts & animations
├── vite.config.ts               # Vite config & base path
├── scripts/
│   └── copy-dist.mjs            # Copies built dist/ assets to project root
└── src/
    ├── App.tsx                  # Main page layout and section state
    ├── constants.ts             # Studio content, clients, work, pricing & FAQ data
    ├── index.css                # Tailwind directives, base styles & grid/marquee utilities
    ├── main.tsx                 # React entry point
    ├── preset-site-routing.ts   # Hash-based section/route navigation helpers
    └── components/
        ├── AuthModal.tsx        # Project inquiry / client login modal
        ├── BrandMark.tsx        # Brandly emblem & client SVG icons
        ├── CaseStudyModal.tsx   # Selected work detail modal
        ├── HeroSection.tsx      # Hero layout with interactive showreel controls
        ├── Navbar.tsx           # Scroll-aware header & mobile navigation
        └── PresetNavLink.tsx    # Hash navigation link wrapper
```

## Customization

- **Content & data:** Update copy, video URL, clients, capabilities, case studies, pricing tiers, and FAQs in `src/constants.ts`.
- **Colors & typography:** Adjust palette tokens (`obsidian`, `surface`, `elevated`, `line`, `alabaster`, `stone`, `volt`) and font families in `tailwind.config.js`.
- **Fonts & page title:** Edit `index.source.html` (remembering it is copied to `index.html` on dev/build).
- **Routing helpers:** `src/preset-site-routing.ts` and `src/components/PresetNavLink.tsx` are included locally so the project builds standalone without external `_shared` dependencies.

## License

Private preset project — © 2026 Brandly Studio.
