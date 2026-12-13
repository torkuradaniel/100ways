# TODO — 1,000 Ways to Make Money

Tick items off as you go. Grouped by phase; V1 = launch with 100 ideas.

## 0. Setup
- [ ] `npm install` and `npm run dev`, then open http://localhost:3000
- [ ] Copy `.env.example` to `.env.local` and set `NEXT_PUBLIC_SITE_URL`
- [ ] Create the GitHub repo and push
- [ ] Deploy to Vercel (preview + production)
- [ ] Decide the domain: standalone vs `northquestfinance.com/ways` (see PRD open questions)

## 1. Brand and design
- [x] Notebook look: ruled paper, margin, holes, handwriting, sticky notes
- [ ] Pick final pen colours and handwriting fonts (`app/globals.css`)
- [ ] Doodles in the margin per category (small hand-drawn icons)
- [ ] Paper texture + coffee-ring / page-turn details (keep it light)
- [ ] Share image that looks like a torn notebook page (`app/ideas/[slug]/opengraph-image.tsx`)
- [ ] Favicon + app icons
- [ ] Test on a real low-end Android phone (Tecno/Infinix) over 3G

## 2. Content (the 100 for launch)
- [ ] Final list of the first 100 ideas across all categories
- [ ] Research and verify every naira figure (capital breakdown, 6/12-month ranges, tiers)
- [ ] Write assumptions and risks for each idea
- [ ] Remove anything risky (Ponzi-like, forex/crypto signals, unlicensed lending)
- [ ] Move ideas from `data/ideas.ts` to a CMS or DB (Sanity / Supabase); keep `lib/ideas.ts` as the only access point
- [ ] Set a review cycle so prices get refreshed (the `reviewed` field)

## 3. Ideas feed
- [x] Numbered list, circle-a-word filters (category, budget), find
- [ ] Paginate / infinite scroll once ideas > 60
- [ ] Save ideas (localStorage), with a "Saved" view
- [ ] WhatsApp share button on cards and idea pages
- [ ] Filters: online/offline, part-time/full-time, state

## 4. Idea page
- [x] What you need (list + circled total), what you could make, if you put in more
- [x] Northquest P.S. sticky note
- [ ] Per-idea OG image with title, capital and 12-month range
- [ ] JSON-LD (HowTo / Article) for SEO
- [ ] "Related ideas" by capital band, not just category

## 5. Ask AI for a plan
- [x] Fill-in-the-blanks: money, state, time, circle your skills
- [x] Deep links to ChatGPT, Claude, Perplexity + copy prompt
- [ ] Test the prompt on 10 ideas in each AI and tune `lib/prompt.ts`
- [ ] Track which AI people click (PostHog event)
- [ ] Optional: add Gemini / Meta AI links if they support prefilled prompts

## 6. The counter (road to 1,000)
- [x] "6 / 1,000 written so far" in the corner
- [x] Sticky note: countdown to the next drop + tell me
- [ ] Persist drop alerts in `/api/subscribe` (DB) with NDPA consent copy
- [ ] Send drop alerts (email via Resend/Brevo, WhatsApp via a provider)
- [ ] "Request an idea" form + API route
- [ ] Plan 250 / 500 / 1,000 milestone campaigns with socials and creators

## 7. Northquest funnel and tracking
- [ ] PostHog: page views, idea views, AI clicks, Northquest clicks, signups
- [ ] UTM on every Northquest link (`utm_source=1000ways`, `utm_campaign=<slug>`) — started in `NorthquestModule`
- [ ] Deep link into the app (Q-Flex / QTarget) instead of the homepage
- [ ] Dashboard: funded accounts and AUM from the site

## 8. Compliance
- [ ] Compliance sign-off on disclaimer copy (footer, idea pages, capital explorer)
- [ ] Confirm product + rate in `lib/config.ts` (`northquest.planningRate`)
- [ ] Privacy notice for contacts collected (NDPA)

## 9. Launch
- [ ] Lighthouse: performance 90+ on mobile, accessibility 95+
- [ ] Sitemap + robots (`app/sitemap.ts`, `app/robots.ts`)
- [ ] Submit to Google Search Console
- [ ] Launch date (January, new-year money resolutions?)
