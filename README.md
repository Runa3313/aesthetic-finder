# Aesthetic Finder ✨

**Find your vibe.** A little quiz by **Her Tech Era** that helps you discover your personal aesthetic: Coquette 🎀, Clean Girl 🫧, Old Money 🤎 or Soft Girl 🌷. At the end you get a personal Pinterest-style moodboard, color palette and style guide that you can save as an image and share with friends.

---

## Features

- **Landing page**: editorial hero and a hand-placed moodboard collage with washi-tape details
- **6-question quiz**: big visual answer cards (photos, color swatches, typographic cards), progress `01 / 06`, back and next buttons, smooth slide transitions, keyboard shortcuts (`A`–`D`, `←`)
- **Deterministic scoring engine**: no randomness, fully unit-tested (every one of the 4,096 possible answer combinations is checked)
- **Results page**
  - Reveal with title, description and your "aesthetic mix" (for example, *83% Coquette with a sprinkle of pastel sweetness*)
  - An art-directed scrapbook moodboard: 1 hero photo and 8 supporting shots in a hand-placed `grid-template-areas` layout, with washi tape, handwritten labels, a pinned note and a magazine-style caption. Every aesthetic has its own photo library.
  - 5-color palette with hex codes (tap a color to copy it)
  - Style guide: Outfit Inspo, Makeup & Beauty, Your Little Essentials, Your Lifestyle
  - Personality section built from your answers (just for fun, with no psychological claims)
- **Save my aesthetic ♡**: exports a 1080×1350 PNG (Instagram 4:5) with the title, moodboard, palette and Her Tech Era branding. It waits for every image to load before capturing. On phones it opens the share sheet when the browser allows it, and otherwise downloads the file.
- **Share with a friend**: uses the Web Share API, and copies the link where that isn't available. Shared links (`/?from=coquette`) show a "Your friend got…" note on the landing page.
- Graceful image fallback (never a broken-image icon), loading shimmer, refresh-safe results, `prefers-reduced-motion` support, focus styles, ARIA radio groups
- Works without any backend, account or API key

## Tech stack

React 18 · TypeScript · Vite · Tailwind CSS v4 · Lucide icons · html-to-image · self-hosted fonts via Fontsource (Playfair Display, Cormorant Garamond, DM Sans) · Vitest

## Project structure

```
aesthetic-finder/
├── index.html
├── public/
│   ├── favicon.svg
│   └── _headers            # Cloudflare Pages cache headers
├── src/
│   ├── App.tsx             # stage machine: landing → quiz → loading → result
│   ├── main.tsx
│   ├── index.css           # Tailwind theme, fonts, animations
│   ├── data/
│   │   ├── photo-manifest.json # ⭐ every photo: Unsplash id, source page, photographer, license, alt, usage
│   │   ├── images.ts       # resolves a photo key → local file (if downloaded) or Unsplash CDN URL
│   │   ├── aesthetics.ts   # the 4 profiles: copy, palettes, moodboards, style guides
│   │   └── questions.ts    # the 6 questions and answer → aesthetic mapping
│   ├── assets/photos/      # local photo copies (created by `npm run images:download`)
│   ├── lib/
│   │   ├── scoring.ts      # pure deterministic scoring + tie-break
│   │   ├── scoring.test.ts # unit tests
│   │   ├── recommendation.ts # provider interface (future LLM hook)
│   │   ├── exportImage.ts  # PNG export (html-to-image)
│   │   └── share.ts        # Web Share / copy-link
│   └── components/
│       ├── LandingPage.tsx   QuizPage.tsx   QuestionCard.tsx   ProgressIndicator.tsx
│       ├── LoadingScreen.tsx ResultsPage.tsx Moodboard.tsx     ColorPalette.tsx
│       ├── StyleGuide.tsx    ShareButton.tsx ExportCard.tsx    SmartImage.tsx
│       └── Decor.tsx         Footer.tsx      Toast.tsx
├── scripts/download-images.mjs  # downloads every manifest photo into src/assets/photos
├── IMAGE_CREDITS.md        # photographer credits for all 103 photos
├── package.json  tsconfig.json  vite.config.ts
```

## How scoring works

Each answer gives +1 point to one aesthetic. The highest total wins.
**Tie-break:** among tied aesthetics, the one you picked most recently wins (Q6 personality counts first, then Q5, and so on). Later questions are more about who you are, so they decide close calls. The logic lives in `src/lib/scoring.ts`, separate from the UI, so you can add questions, weights or new aesthetics later.

## Local development

Requires Node.js 20.19+ (or 22+).

```bash
npm install
npm run images:download   # recommended: saves all 103 photos into the project (~15 MB)
npm run dev               # http://localhost:5173
npm test                  # unit tests for the scoring engine
```

`images:download` is optional. Without it, the app loads every photo from the Unsplash CDN. With it, the photos are bundled with your site, so it doesn't depend on any third-party image URL. Commit `src/assets/photos/` so Cloudflare deploys the local copies.

Tip: `http://localhost:5173/?preview=oldMoney` jumps straight to a result page (handy for design review). Values: `coquette`, `cleanGirl`, `oldMoney`, `softGirl`.

## Build

```bash
npm run build      # type-checks, then outputs static files to dist/
npm run preview    # serve the production build locally
```

## GitHub repository setup

1. On GitHub, click **New repository** and name it `aesthetic-finder`. Leave "Add a README" unchecked.
2. In the project folder:

```bash
git init
git add .
git commit -m "Aesthetic Finder v1"
git branch -M main
git remote add origin https://github.com/<your-username>/aesthetic-finder.git
git push -u origin main
```

`node_modules/` and `dist/` are already in `.gitignore`.

## Deploy to Cloudflare Pages

1. Go to **Cloudflare dashboard → Workers & Pages → Create → Pages → Connect to Git** and pick the `aesthetic-finder` repo.
2. Build settings:
   - **Framework preset:** Vite (or None)
   - **Build command:** `npm run build`
   - **Build output directory:** `dist`
   - **Environment variable (optional):** `NODE_VERSION` = `22`
3. Click **Save and Deploy**. Your site goes live at `https://aesthetic-finder.pages.dev` (or similar), and every push to `main` redeploys it automatically.
4. Optional: add a custom domain under **Custom domains**.

**No-Git alternative:** run `npm run build`, then in Cloudflare choose **Pages → Upload assets** and drag in the `dist` folder. Or use `npx wrangler pages deploy dist`.

The app is a single page with no client-side routes, so it needs no redirect rules.

## Images

All photos are described in **`src/data/photo-manifest.json`**. Each entry has:

| Field | Meaning |
|---|---|
| key (e.g. `coq-ribbon-by-the-lake`) | Descriptive identifier used in the code |
| `unsplashId` | The `photo-…` ID on Unsplash's image CDN |
| `source` | The photo's page on unsplash.com |
| `photographer` / `license` | Credit and license (Unsplash License) |
| `alt` | Accessible description |
| `aesthetic` / `section` / `usedIn` | Where it's used: aesthetic, plus moodboard, outfits, beauty, essentials, quiz or landing |

**To replace a photo:** open a photo on Unsplash, copy the ID after `photo-` from its `images.unsplash.com` URL, and update `unsplashId`, `source`, `photographer` and `alt` for that entry. If you downloaded photos, delete that key's `.jpg` from `src/assets/photos/` and run `npm run images:download` again.

Captions and copy for each aesthetic live in `src/data/aesthetics.ts`. The quiz answer photos are set in `src/data/questions.ts`.

## Adding AI later

`src/lib/recommendation.ts` defines a `RecommendationProvider` interface. The MVP uses `deterministicProvider`, which runs fully locally. To add an LLM:

1. Create a server-side endpoint such as a Cloudflare Pages Function (`functions/api/aesthetic.ts`). Store the API key there as an encrypted environment variable.
2. Write a provider that sends the answers and the deterministic result to `/api/aesthetic`, then merges the model's personalized copy into the result.
3. Fall back to `deterministicProvider` if the request fails.

**Never put an API key in the frontend code.**

## Image credits

Photos from [Unsplash](https://unsplash.com), used under the [Unsplash License](https://unsplash.com/license) (free to use, no attribution required). Every photographer is credited in [`IMAGE_CREDITS.md`](IMAGE_CREDITS.md), and Unsplash is credited in the site footer. Decorative stars, hearts and bows are original inline SVGs.

---

Made with ♡ by Her Tech Era
