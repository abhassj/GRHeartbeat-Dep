# Brand assets

| File | What it is |
| --- | --- |
| `logo-master.png` | **Master for all exports.** Trimmed from `GR Heartbeat LOGO.png` (the approved logo, 1536×1024 RGBA): alpha < 8 zeroed, cropped to the alpha bounds (x 43–1497, y 284–656 → 1455×373), 7 px (2% of height) transparent padding → 1469×387. Semi-transparent edge pixels that were lighter than their nearest opaque neighbour took that neighbour's colour (removes a 1 px light fringe on dark backgrounds; alpha and opaque pixels unchanged). |
| `GR Heartbeat LOGO.png` | The client's approved source file, unmodified. |
| `gr-heartbeat-logo*.{png,webp}`, `gr-heartbeat-logo-original.png`, `Gr_heartbeat_logo.png` | Older designs. Not used. |
| `GR_heartbeat_favicon.png` | Client GR-on-red-cross mark (3.3 MB, gitignored). Source of the favicon set: trimmed to the mark (x 394–1652, y 488–1644), on a white tile (rounded for the browser icons). No watermark found. |

Exports (Pillow, premultiplied-alpha Lanczos resize, lossless WebP):

- `src/assets/brand/logo-1x.webp` 182×48 and `logo.webp` 364×96 (rendered at most 48 CSS px tall).
- `public/favicon.ico` (16/32/48), `favicon-32.png` (rounded white tile), `apple-touch-icon.png` (180), `icon-192.png`, `icon-512.png` (white square): from `GR_heartbeat_favicon.png`. Fallback if it is not approved: the GR cropped from `logo-master.png` (commit 665bfa7).
- `gr-heartbeat-logo-original.png` is untracked (gitignored) and kept locally.

TODO(client): SVG and a reversed (light-on-dark) version of the approved logo.
