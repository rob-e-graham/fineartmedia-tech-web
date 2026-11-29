# COUNTERCULTURE: brief for planning with Codex

Full spec (living doc): https://claude.ai/artifact/TXvTj9ziqRwbwvQJh8Eiw9
Design mockups: https://claude.ai/artifact/QcVz9sEHjTNStMP4JWYJF4
(Both are private until shared from their Share menu.)

## What it is
counterculture.vip: an open artist platform with a curated front page.
MySpace (custom profiles, Top 10 friends, messaging) + Bandcamp (music sales,
downloads) + Patreon (paid VIP blog tiers) + print-on-demand merch, vinyl and
cassette preorders, Counterculture Radio, and YouGig event links. Lowest fees
possible for artists.

## Current state
- `counterculture/` in this repo: static Astro + TypeScript site (v0.1):
  editorial home, directory, reusable artist profile, typed content schemas,
  build-time integrity checks. Sample data only. Draft PR #2.
- Existing Counterculture store runs on Square + Printful; radio on counterculture.vip.

## Proposed stack
Astro (server routes) on Cloudflare, Supabase (auth + Postgres), Cloudflare R2
(private masters, print files), Stripe Checkout + Connect (Express accounts,
separate charges and transfers), Printful API (one Counterculture store).

## Build order (each gated)
1. Foundations: auth, schema, append-only ledger, Stripe + Printful test mode.
2. Move Counterculture's own merch off Square; 10 real orders + 1 refund reconcile.
3. Artist pages + Merch Wizard + Stripe Connect payouts; 5 pilot artists.
4. Digital releases (previews, signed downloads).
5. Open signup with moderation, reports, takedowns.
6. Community: Top 10, DMs, VIP subscriptions. Then radio archive, vinyl/cassette
   preorders, YouGig integration, AI design pilot.

## Open decisions
Royalty model (profit split vs low take rate), digital split, who pays Stripe
fees, default prices, payout hold period, founding-artist fee offer, VIP tier
pricing, YouGig partnership owner, pilot artists.

## Ask for Codex
Turn this into an engineering plan: database schema, API routes and webhooks,
Stripe Connect flow, Printful order flow, task breakdown for Phase 1 with
estimates, and risks.
