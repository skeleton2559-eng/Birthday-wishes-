# A Birthday Surprise 💜

A cinematic, one-page birthday website — Next.js 15 + TypeScript + Tailwind CSS + Framer Motion. No backend, no database. Everything you'll ever need to edit lives in **one file**: `config.ts`.

## 1. Install

You need [Node.js 18.18+](https://nodejs.org) installed. Then, from this folder:

```bash
npm install
```

## 2. Run it locally

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The site hot-reloads as you edit.

## 3. Make it yours — edit `config.ts`

Open `config.ts` at the project root. Every piece of text on the site comes from here:

- `herName`, `myName`
- `birthdayDate` — powers the live countdown. Format: `"YYYY-MM-DDTHH:mm:ss"`
- `hero` — headline, subheading, button text
- `timeline` — the 6 love-story cards (emoji, title, date, description). Add or remove entries freely — the section re-renders automatically.
- `loveLetter` — the text inside the envelope (use `\n\n` for a new paragraph)
- `reasons` — the floating "reasons I love you" cards
- `distance` — the two location labels, the km figure, and the caption
- `secret.password` — the password for the hidden page at `/secret`
- `ending.lines` — the three final lines of the surprise ending
- `music` — path + label for the background song

You never need to open any other file to update copy.

## 4. Add your photos

Drop image files (`.jpg`, `.jpeg`, `.png`, `.webp`, `.avif`, `.gif`) into:

```
/public/photos
```

They show up automatically in the Memory Gallery, in a masonry layout with blur-up loading and a full-screen lightbox — no code changes needed. Supports 100+ images; larger images are automatically optimized and lazy-loaded by Next.js.

## 5. Add your videos

Drop video files (`.mp4`, `.webm`, `.mov`) into:

```
/public/videos
```

Each one automatically gets a thumbnail, a play button, and opens in a modal player.

## 6. Add music

Put one MP3 at:

```
/public/music/song.mp3
```

(Or change the path in `config.ts` under `music.src`.) Browsers block autoplaying audio with sound, so the song only starts once she taps the music button in the bottom-right corner — this is expected behavior, not a bug.

Optional: add a short click sound at `/public/sounds/heart-pop.mp3` for the interactive heart-tap section. If you skip this, the heart still animates and confettis — it just won't make a sound.

## 7. Deploy on Vercel

The easiest path:

1. Push this folder to a new GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import that repository.
3. Leave all settings on their defaults (Vercel auto-detects Next.js) and click **Deploy**.
4. You'll get a live URL in about a minute — share that link with her.

Or, from the command line:

```bash
npm install -g vercel
vercel
```

and follow the prompts.

## Project structure

```
birthday-surprise/
├── app/
│   ├── layout.tsx          # fonts, metadata, global shell
│   ├── page.tsx             # assembles every section, scans /public for media
│   ├── globals.css          # glassmorphism, gradients, animation utilities
│   └── secret/
│       └── page.tsx         # password-protected page
├── components/
│   ├── AmbientBackground.tsx  # aurora gradient, floating hearts, sparkles
│   ├── LoadingScreen.tsx      # elegant entry loading screen
│   ├── ClientLoadingGate.tsx  # reveals the page after loading finishes
│   ├── MusicPlayer.tsx        # click-to-play background music
│   ├── Hero.tsx
│   ├── Timeline.tsx
│   ├── Gallery.tsx             # masonry + lightbox
│   ├── Lightbox.tsx
│   ├── VideoMemories.tsx       # thumbnails + modal player
│   ├── LoveLetter.tsx          # animated envelope + typewriter
│   ├── Reasons.tsx
│   ├── Countdown.tsx
│   ├── DistanceMap.tsx
│   ├── InteractiveHearts.tsx   # confetti + vibration + sound
│   ├── SurpriseEnding.tsx
│   └── Footer.tsx
├── lib/
│   └── getMedia.ts          # scans /public/photos and /public/videos
├── public/
│   ├── photos/               # ← put her photos here
│   ├── videos/                # ← put videos here
│   ├── music/                  # ← put song.mp3 here
│   └── sounds/                 # optional: heart-pop.mp3
├── config.ts                # ← EDIT THIS FILE for all your content
├── tailwind.config.ts
├── package.json
└── README.md
```

## Notes

- Fully responsive — tested down to small mobile widths.
- Respects `prefers-reduced-motion` for accessibility.
- No environment variables, database, or API keys required.
- The `/secret` route is not linked anywhere obvious except a small "one more thing 🔒" link at the very bottom of the page — it's meant to be found.
