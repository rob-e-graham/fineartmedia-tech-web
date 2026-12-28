---
# Copy this file to <slug>.md (e.g. vanta-loop.md). Files starting with _ are ignored.
schemaVersion: 1
artistId: art_xxxxxx          # unique, never changes: art_ + 6+ lowercase letters/digits
slug: artist-name             # page address: counterculture.vip/artists/artist-name
displayName: Artist Name
location: Naarm / Melbourne
genres: [jungle, drum and bass]
tagline: One line, up to 140 characters.
accent: "#e8ff3a"             # page colour
status: draft                 # draft until the artist approves the preview, then published
# image: ./images/artist-name.jpg   # put the photo in src/content/artists/images/
# imageAlt: Artist Name on stage
# imageCredit: Photographer name
embeds:                       # players shown on the page, in order
  - { provider: soundcloud, title: "Track or set name", url: "https://soundcloud.com/user/track" }
  - { provider: mixcloud,   title: "Counterculture Radio session", url: "https://www.mixcloud.com/user/mix-name/" }
  - { provider: youtube,    title: "Live video", url: "https://www.youtube.com/watch?v=VIDEOID" }
links:
  - { kind: social, label: Instagram, url: "https://www.instagram.com/handle" }
---

Short bio from the artist form (question 9). Plain text or simple Markdown, no HTML.
