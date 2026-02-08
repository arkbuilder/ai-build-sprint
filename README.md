# Spring into AI — Rules & Scoreboard Helper

A Next.js web application for the **5-week AI Build Sprint**: ship every week, build in public, learn fast, stack reps. Features complete rules, a scoring system, countdown timer, and weekly checklist.

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | [Next.js 16](https://nextjs.org/) (App Router, React Server Components) |
| Language | TypeScript 5 |
| UI Components | [shadcn/ui](https://ui.shadcn.com/) (New York style) |
| Styling | [Tailwind CSS 4](https://tailwindcss.com/) with CSS variables and `oklch` color space |
| Icons | [Lucide React](https://lucide.dev/) |
| Forms | React Hook Form + Zod validation |
| Charts | [Recharts](https://recharts.org/) |
| Analytics | [Vercel Analytics](https://vercel.com/analytics) |
| Package Manager | [pnpm](https://pnpm.io/) |

## Prerequisites

- **Node.js** ≥ 18.17 (LTS recommended)
- **pnpm** ≥ 8 — install globally with `npm install -g pnpm`

## Getting Started

### 1. Clone the repository

```bash
git clone <repo-url>
cd ai-build-sprint
```

### 2. Install dependencies

```bash
pnpm install
```

### 3. Run the development server

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### 4. Build for production

```bash
pnpm build
pnpm start
```

## Available Scripts

| Command | Description |
|---|---|
| `pnpm dev` | Start the Next.js development server with hot reload |
| `pnpm build` | Create an optimized production build |
| `pnpm start` | Serve the production build locally |
| `pnpm lint` | Run ESLint across the project |

## Project Structure

```
├── app/                  # Next.js App Router
│   ├── globals.css       # Tailwind imports, CSS custom properties (light/dark themes)
│   ├── layout.tsx        # Root layout (fonts, metadata, analytics)
│   └── page.tsx          # Main page — sprint rules, scoreboard, countdown
├── components/
│   ├── theme-provider.tsx  # next-themes wrapper for dark/light mode
│   └── ui/               # shadcn/ui primitives (button, card, accordion, etc.)
├── hooks/
│   ├── use-mobile.ts     # Responsive breakpoint hook (768px)
│   └── use-toast.ts      # Toast notification state management
├── lib/
│   └── utils.ts          # cn() helper — clsx + tailwind-merge
├── public/               # Static assets (favicons, images)
├── styles/
│   └── globals.css       # Legacy/alternate global styles
├── components.json       # shadcn/ui configuration
├── next.config.mjs       # Next.js config
├── postcss.config.mjs    # PostCSS config (@tailwindcss/postcss)
└── tsconfig.json         # TypeScript config with @/* path alias
```

## Adding shadcn/ui Components

This project uses the [shadcn/ui CLI](https://ui.shadcn.com/docs/cli). To add a new component:

```bash
npx shadcn@latest add <component-name>
```

The configuration lives in `components.json` — components land in `components/ui/`, utils in `lib/`, and hooks in `hooks/`.

## Theming

The app uses a CSS-variable-based theming system defined in `app/globals.css`:

- **Light theme** — `:root` selector
- **Dark theme** — `.dark` selector (applied by default via `<html class="dark">`)
- Colors use the **oklch** color space for perceptually uniform transitions
- The accent color is a vivid blue-violet (`oklch(0.62 0.18 264)`)

To customize colors, edit the CSS custom properties in `app/globals.css`.

## Deployment

The project is configured for seamless deployment to **Vercel**:

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy
vercel
```

The `next.config.mjs` has `images.unoptimized: true` set, making it compatible with static exports and other hosting providers.

## License

This project is private. See the repository settings for access details.
