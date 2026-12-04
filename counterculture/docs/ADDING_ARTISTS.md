# Adding an artist page (pre-launch)

Artists fill in the Google Form ("COUNTERCULTURE Artist Page Form"). Each
response becomes one Markdown file plus optional merch records.

## 1. Artist file
Copy `src/content/artists/_template.md` to `src/content/artists/<slug>.md`.

| Form question | Field |
| --- | --- |
| 1 Artist name | `displayName` |
| 6 Location | `location` |
| 7 Genres | `genres` |
| 8 Page address | `slug` |
| 9 Bio | Markdown body |
| 10 Tagline | `tagline` |
| 12 Colour | `accent` (hex) |
| 13 Photo / 15 Credit | `image` (save in `src/content/artists/images/`), `imageAlt`, `imageCredit` |
| 16 SoundCloud, 17 Mixcloud, 20 YouTube | `embeds` (one per track, mix or video) |
| 18 Bandcamp, 19 Spotify | `links` with `kind: listen` |
| 23–25 Socials | `links` with `kind: social` / `website` |

Private details (name, email, phone) never go in these files.

Keep `status: draft` until the artist approves their preview, then `published`.

## 2. Shirts
Add one record per shirt to `src/data/products.json`:

```json
{
  "id": "prd_abc123", "productId": "prd_abc123",
  "artistId": "art_xxxxxx",
  "title": "Tidal Static oversized tee",
  "status": "published",
  "image": "/merch/artist-name-tidal-static-tee.jpg",
  "imageAlt": "Black oversized tee with yellow circle print",
  "colour": "Black", "sizes": ["S", "M", "L", "XL"],
  "currency": "AUD", "priceMinor": 5995,
  "provider": "square",
  "checkoutUrl": "https://<your-square-site>/product/...",
  "termsVersion": "physical-85-15-v1"
}
```

Put the photo in `public/merch/` (lowercase, hyphens, .jpg/.png/.webp,
ideally 1200×1500). Until native checkout exists, **Buy** goes to the
existing Square product page.

## 3. Check
`npm run build` fails with a clear message on duplicate IDs or slugs, links to
unapproved sites, missing image credits or broken references. Players that
can't be embedded fall back to a plain link.
