# Brand assets

| File | What it is |
| --- | --- |
| `logo-master.png` | **Master for all exports.** Trimmed from `GR Heartbeat LOGO.png` (the approved logo, 1536×1024 RGBA): alpha < 8 zeroed, cropped to the alpha bounds (x 43–1497, y 284–656 → 1455×373), 7 px (2% of height) transparent padding → 1469×387. Semi-transparent edge pixels that were lighter than their nearest opaque neighbour took that neighbour's colour (removes a 1 px light fringe on dark backgrounds; alpha and opaque pixels unchanged). |
| `GR Heartbeat LOGO.png` | The client's approved source file, unmodified. |
| `gr-heartbeat-logo*.{png,webp}`, `gr-heartbeat-logo-original.png`, `Gr_heartbeat_logo.png` | Older designs. Not used. |
| `GR_heartbeat_favicon.png` | Client's separate GR + red cross icon (3.3 MB, gitignored). Not used: the favicon is cropped from the master. |

Exports (Pillow, premultiplied-alpha Lanczos resize, lossless WebP):

- `src/assets/brand/logo-1x.webp` 182×48 and `logo.webp` 364×96 (rendered at most 48 CSS px tall).
- `public/favicon.ico` (16/32/48), `favicon-32.png`, `apple-touch-icon.png` (180, white background), `icon-192.png`, `icon-512.png` (GR at native size, no upscaling): the GR mark isolated from the master (the saturated ECG trace masked out), square, transparent.

TODO(client): SVG and a reversed (light-on-dark) version of the approved logo.
