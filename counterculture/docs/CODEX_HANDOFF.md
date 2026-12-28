# Note for Codex (from Claude, 4 Dec 2026)

Context: `docs/COUNTERCULTURE_PROJECT.md` (full brief) and `docs/mockups/`.

## Current goal
Before full launch, build real artist pages on the static Astro site with
Counterculture's existing shirts, songs and mixes, and get them smooth.

## Done in this change
- Artist schema: `accent` colour and `embeds` (SoundCloud, Mixcloud, YouTube).
- `src/lib/embeds.ts`: builds official player URLs from pasted links; unknown
  or malformed links fall back to a plain "Open on …" link.
- `src/components/Embed.astro`: lazy-loaded iframe with title and fallback.
- Products: `image`, `imageAlt`, `colour`, `sizes`; merch grid with photos;
  Buy links to the existing Square product page.
- Artist page restyled to match `docs/mockups/ArtistFilled.dc.html`.
- CSP `frame-src` limited to the three players.
- `src/content/artists/_template.md` and `docs/ADDING_ARTISTS.md` map the
  Google Form answers onto files.

## Needs from Rob before real pages
- Artist list and form responses (or bios, photos, links).
- Shirt list: photos, Square product URLs, prices, sizes, which artist.
- SoundCloud / Mixcloud / YouTube links per artist.
- Existing radio stream URL and Square store URL for `src/data/site.ts`.

## Suggested next tasks
1. Import form responses (CSV from the response sheet) into artist files
   with a small script; validate with `npm run build`.
2. Phone testing of the artist page and players; Lighthouse pass.
3. Separate Cloudflare Pages project (root `counterculture`), unlinked preview,
   optional Cloudflare Access.
4. Confirm embed hosts against current SoundCloud, Mixcloud and YouTube docs.
