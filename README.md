# 1,000 Ways to Make Money

Mobile-first Next.js site: 1,000 ways to make money, written like a notebook. Each idea shows what you need to start and what you could make, and gives you a ready-made question for your AI. Powered by Northquest Finance.

```bash
npm install
cp .env.example .env.local
npm run dev        # http://localhost:3000
```

Stack: Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4. No database yet — ideas live in `data/ideas.ts` (sample figures, not verified).

## Structure

```
app/
  page.tsx                 Home: hero, drop countdown, new this week, feed
  ideas/[slug]/page.tsx    Idea page (static, one per idea)
  api/ideas/route.ts       GET  /api/ideas?category=&maxCapital=&q=
  api/ideas/[slug]/route.ts GET /api/ideas/:slug
  api/subscribe/route.ts   POST /api/subscribe  { contact, source }
components/                UI (cards, feed, capital explorer, Ask AI, Northquest module…)
data/ideas.ts              The catalogue (replace with CMS/DB)
lib/
  ideas.ts                 Data access — the only place that reads data/
  prompt.ts                The preset AI prompt + assistant deep links
  config.ts                Site, drop schedule, Northquest product/rate
  format.ts                ₦ formatting
TODO.md                    Launch checklist
```

## Adding an API

Create `app/api/<name>/route.ts` and export `GET`/`POST`:

```ts
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const body = await req.json();
  return NextResponse.json({ ok: true });
}
```

Read data through `lib/ideas.ts` so routes keep working when ideas move to a database.

## Ask AI

No AI API is called. `lib/prompt.ts` builds a prompt from the idea + the user's presets and opens it in ChatGPT (`chatgpt.com/?q=`), Claude (`claude.ai/new?q=`) or Perplexity (`perplexity.ai/search?q=`). Edit the prompt there; keep it under ~2,000 characters so the URL stays safe.

## Design: a notebook

The home page opens as a two-page notebook. The cover holds a hand-lettered title, a ballpoint kiosk illustration, and the weekly memo. The facing page holds the searchable idea index. On narrow screens the pages stack, and the Index tab jumps directly to the catalogue.

The paper, binding, and ink palette live in `app/globals.css`. Caveat supplies variable-weight handwriting for entries and annotations. The cover lettering and kiosk are local WebP assets in `public/`. The idea index, weekly memo, and detail worksheet each have a scoped CSS module.
