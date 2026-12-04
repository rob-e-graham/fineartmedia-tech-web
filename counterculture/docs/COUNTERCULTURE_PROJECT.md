# COUNTERCULTURE: full project brief

Last updated: 4 December 2026
Owner: Rob (Counterculture). YouGig co-built by Rob and Miles.
Purpose: a single document to keep Codex and collaborators up to date.

Related (private until shared from their Share menus):
- Living spec: https://claude.ai/artifact/TXvTj9ziqRwbwvQJh8Eiw9
- Design mockups: https://claude.ai/artifact/QcVz9sEHjTNStMP4JWYJF4
- Code: `counterculture/` in `rob-e-graham/fineartmedia-tech-web`, branch `claude/keen-brown-56z72q`, draft PR #2

---

## 1. Vision

counterculture.vip becomes an open, artist-owned home for underground music:
a cross between MySpace, Bandcamp and Patreon, with print-on-demand merch,
dubplates, cassette mixtapes, digital art and music downloads, Counterculture
Radio, YouGig events and a paid VIP blog. Lowest practical fees for artists.

- **Open access:** any DJ, producer, band, visual artist or label can sign up,
  build a page and sell.
- **Curated front:** the homepage, collections and radio features are chosen
  by Counterculture. Joining never guarantees a feature.
- **Artists only make creative decisions.** They never need to understand
  Stripe, Printful or web design.
- **Target:** signup to live page in under 5 minutes; first product in under
  10 minutes with artwork ready.

## 2. What exists today

| Item | State |
| --- | --- |
| Current counterculture.vip | Live radio show site. Look and radio setup are good and should carry over. Not yet reviewed in code. |
| Current store | Square checkout with Printful fulfilment. Stays live until the new checkout is proven. |
| YouGig | Separate events platform built by Rob and Miles. Not part of this project: no shared Stripe account, accounts or code. Counterculture may link to events listed there. |
| `counterculture/` (this repo) | Static Astro 5 + TypeScript site: editorial home, artist directory, reusable artist profile, Shop/Music/Radio/Events/Join/About. Typed content schemas, build-time checks (duplicate IDs/slugs, broken references, https and approved hosts only, artwork alt text and credit). Sample data only. Builds clean. |
| Cloudflare Pages | Existing project deploys fineartmedia.tech as raw files. A separate Pages project is needed for COUNTERCULTURE (root `counterculture`, build `npm run build`, output `dist`). |

## 3. Features

### Artist pages (MySpace layer)
- Fully editable and modular. Artists add, remove, reorder and restyle modules.
- Starting templates are preset module layouts that echo familiar formats
  without copying any platform's branding:
  - Classic profile (banner, sidebar bio, Top 10, comments; wallpaper; video)
  - Photo grid (phone-first grid with highlights)
  - Vertical video feed (full-screen video, shop-this button)
  - Feed / timeline
  - Link in bio
  - Release page (one release front and centre)
  - Fully customised (wallpaper, fonts, colours, stickers, video header)
- Theme controls: colours, curated fonts, background images and tiled
  wallpapers, borders, button styles, profile song (plays only on press).
- Later: custom CSS scoped to the artist's page. Never custom HTML or scripts.
- Top 10 friends, wall comments, direct messages, follow, verified badges.

### Modules
| Module | Source |
| --- | --- |
| Music player and downloads (hosted) | Counterculture (WAV, FLAC, MP3; name your price) |
| Digital art downloads | Counterculture (high-res files, licence terms) |
| Merch | Printful via Counterculture |
| Dubplates (vinyl cut to order) | Counterculture, supplier TBC |
| Vinyl pressing preorders | Counterculture, presses when target is reached |
| Mixtapes (cassettes) | Counterculture, supplier TBC |
| Radio shows | Counterculture Radio archive |
| SoundCloud / Mixcloud | Official embeds |
| YouTube / Vimeo | Official embeds, including video headers |
| Events | YouGig |
| VIP blog (paid tiers) | Counterculture with Stripe subscriptions |
| Top 10, wall, gallery, about, links | Counterculture |
| Instagram, TikTok, Bandcamp, Spotify | Official embeds where offered |

Outside services start as embeds (no approval needed). Automatic catalogue
sync needs each service's API access, which may be limited; confirm first.

### Artist Studio
Four sections: My Page, My Merch, My Music, My Earnings. One "next step" card.
Autosave everywhere. Plain words ("Get paid", not "Connect onboarding").

Onboarding: sign up (magic link or Google) → name, type and page address →
look → links → page goes live → first product → "Get paid" (Stripe-hosted
onboarding, only when they first sell).

### Merch Wizard
- Short curated catalogue (tee, oversized tee, hoodie; 2–3 colours each).
- Upload artwork → automatic print checks (size/DPI, transparency, edges,
  thin lines) → Printful mockups → set price with live earnings → publish.
- Design routes: upload own; request a Counterculture design (admin queue);
  AI design assistant later (caps, consent, human approval before print).
- First product from a new artist gets a human check.

### VIP blog (Patreon layer)
- Artist sets 1–3 monthly tiers (example A$3 / A$8 / A$15).
- Locked posts, unreleased tracks, stems, sample packs, early or secret ticket links.
- Same rights warranty and takedown rules as releases. Paid edits and bootlegs
  of other people's records create copyright liability.

### Radio
- MVP: existing stream with direct-link fallback, "Now playing" artist card.
- Next: on-demand archive linked to artists and their stores.
- Later: 24/7 channel. Confirm streaming and public-performance licences first.

### Events (YouGig)
- Events module on profiles showing real YouGig events.
- VIP early-access ticket links, Top 10 referral links, ticket + merch/tape bundles.
- Ticket revenue stays YouGig's and the promoter's.

## 4. Money

### Payments model
- **Stripe account: Rob's personal Stripe account** (decided 4 Dec 2026). Not YouGig's.
- Stripe Checkout on the platform account; separate charges and transfers so
  one cart can hold several artists.
- Artists on Stripe Express connected accounts with Stripe-hosted identity checks.
- Counterculture is the seller of record; handles refunds and disputes.
- Payable after hold: digital 14 days after sale, physical 14 days after
  shipping. Weekly transfers.
- Append-only ledger: every line, cost, royalty, refund, transfer, adjustment,
  with Stripe/Printful IDs. Balances computed, never edited.
- Signed, idempotent, out-of-order-safe webhooks. Printful order only after
  verified payment.

### Fees (undecided; pick one)
| Option | Digital / VIP | Merch | Physical (dubplates, tapes, vinyl) |
| --- | --- | --- | --- |
| A. Profit split (earlier plan) | 95% artist / 5% CC | 85/15 of profit; 80/20 if CC-designed | 85/15 of profit |
| B. Low take rate (AI Mode chat) | 2–3% + Stripe | Artist sets margin over production cost, 0% platform fee | 3–5% |

Also undecided: who pays Stripe fees on digital; founding-100 artists at 0%
for life or 12 months; default prices and minimums.

## 5. Safety, scaling and editing (highest-risk areas)

**Scaling:** pre-rendered artist pages cached at the edge and rebuilt on
publish; media from R2 via CDN; background job queue with an admin queue for
failures; rate limits; row-level security; indexes on slug, artist ID, order
status; error tracking, uptime alerts, daily backups with tested restore.

**Safe onboarding:** email verification and bot protection; upload quarantine
(type/size check, re-encode, strip metadata); new accounts limited until review
or Stripe identity clears; rights confirmation on every upload; reserved names
and verified badges; report link on every page with one-click hide; takedown
address; repeat infringers lose selling rights.

**Reliable editing:** page = versioned, schema-validated module list; autosaved
drafts and explicit Publish; version history and restore; live phone and desktop
preview; conflict prompt for concurrent edits; embeds lazy-load with fallbacks;
every module tested at phone width; contrast checks; Counterculture header and
Report link always present.

## 6. Architecture

Decision: custom build, not WordPress (plugin sprawl, cost at scale, security,
poor fit for per-artist modular pages).

| Layer | Choice |
| --- | --- |
| Web | Astro + TypeScript with server routes on Cloudflare (extend existing site) |
| Database and auth | Supabase Postgres + Auth, row-level security |
| Files | Cloudflare R2 (private masters, print files, previews) |
| Payments | Stripe Checkout, Connect, Subscriptions |
| Merch | Printful API, one Counterculture store |
| Jobs | Queue for audio, mockups, orders, payouts, email |
| Events | Links out to event listings (YouGig or elsewhere); no shared code or accounts |

Core records: Artist, Page (versioned module JSON), Product/Variant,
Release/Track, Digital art, Physical campaign, VIP tier/post/subscription,
Order/Order line, Ledger entry, Design request, Message, Friendship (Top 10),
Report, Webhook event. Stable IDs, money in integer cents, terms version
snapshotted at purchase. v0.1 schema carries over.

Free tiers (Cloudflare, Supabase, R2) should cover early use; Stripe and
Printful charge per sale. Budget for paid tiers once usage grows.

## 7. Build order (each phase gated)

1. **Foundations:** auth, schema, ledger, admin, Stripe + Printful test mode.
   Gate: test checkout makes a correct Printful draft and ledger entries,
   including duplicate webhooks.
2. **Counterculture's own store off Square.** Gate: 10 real orders + 1 refund
   reconcile. Then retire Square.
3. **Artist pages, page editor (templates + core modules), Merch Wizard,
   Connect payouts.** Gate: 5 pilot artists, a full payout cycle reconciled.
4. **Digital music and art downloads.** Gate: purchase, delivery, reissue,
   refund tested.
5. **Open signup with moderation.** Gate: legal review, moderation load measured.
6. **Community and extras:** Top 10, wall, DMs, VIP subscriptions, radio
   archive, dubplate/tape/vinyl pilots, deeper YouGig, AI design pilot.

## 8. Mockups (on the design canvas)

Home (curated front) · Artist page · Artist page filled in (sample artist
"Vanta Loop", fictional) · Artist page with every module · Artist Studio
onboarding (phone, clickable) · Templates: classic profile with wallpaper and
YouTube, photo grid, vertical video feed, fully customised.

## 9. Open decisions

- [ ] Fee model: A (profit split) or B (low take rate)
- [ ] Who pays Stripe fees on digital
- [ ] Founding-artist offer
- [ ] Default prices and minimums (proposed A$59.95 tee, A$89.95 hoodie)
- [ ] Payout hold period
- [ ] Dubplate, cassette and vinyl suppliers and prices
- [ ] VIP tiers: fixed or artist-set
- [ ] Pilot artists (5)
- [ ] Design service pricing
- [ ] Legal: artist agreement, marketplace terms, privacy, GST, consumer law (Australian adviser)

## 10. Ask for Codex

1. Plan Stripe on Rob's personal Stripe account (not YouGig's): Checkout, webhooks, refunds, later Connect payouts.
2. Produce the database schema (SQL + row-level security policies).
3. Define the page module JSON schema and versioning.
4. List API routes and webhook handlers for Phases 1–3.
5. Break Phase 1 into tasks with estimates and risks.
