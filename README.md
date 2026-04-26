# Mall Interactive Sales Deck

A production-ready interactive sales deck concept for **Mall of America**, built for the screening assignment around **leasing, sponsorship, and event sales**.

## What ships in this repo
- Non-linear chapter navigation with a full-screen `Deck Map`
- Cinematic hero with official Mall of America video and poster fallback
- Story modules for `Why Here`, `Leasing Engine`, `Attractions`, and `Sponsorship`
- Dedicated `Events Module` with venue cards and official inquiry paths
- Strong closing conversion layer for leasing, partnerships, and meetings
- Responsive Next.js build tuned for desktop and tablet

## Tech stack
- `Next.js` App Router
- `TypeScript`
- `Tailwind CSS v4`
- `React 19`
- `Lucide React`

## Local development
```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production check
```bash
npm run build
npm run start
```

## Deployment
Set `NEXT_PUBLIC_SITE_URL` before deploying so metadata resolves to the final public URL.

Example:
```bash
cp .env.example .env.local
```

Recommended target: `Vercel`

## Project docs
- Source log: `docs/sources.md`
- Assignment write-up: `docs/writeup.md`

## Notes
- Official Mall of America images are stored in `public/media`
- Official Mall of America MP4 reels are used directly from current property URLs
- The experience respects `prefers-reduced-motion` and falls back cleanly to poster-first media
