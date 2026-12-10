# Figma Launch frames -- the visual measure for v2

Source: Jocc, Telegram 2026-12-10, exported from the Figma file named in
`docs/HANDOFF-v2.md` section 2. Unmodified except for being renamed and un-nested.

| File | Size | Frame |
|---|---|---|
| `desktop-1440.jpg` | 1440 x 6873 | Home - Desktop / HU Launch |
| `tablet-768.jpg` | 768 x 8985 | Home - Tablet / HU Launch |
| `mobile-390.jpg` | 390 x 11031 | Home - Mobile / HU Launch |

These are the three widths HANDOFF-v2 names as the acceptance measure (T6, T8). They
are here because the team cannot open Figma: without them, every "matches the Launch
frame" criterion would be unverifiable, and we would have had to say so instead of
checking it.

They are tall. To read a section, crop it rather than opening the whole file -- the
machine has ffmpeg, no ImageMagick and no PIL:

```bash
ffmpeg -i desktop-1440.jpg -vf "crop=1440:900:0:0" -y /tmp/hero.jpg
```

An earlier attempt to send the same design as a Telegram *photo* arrived at 109x1280 --
Telegram downscales photos but not documents. Worth remembering before asking for
another export.
