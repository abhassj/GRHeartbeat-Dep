# Photo manifest

Except the video posters (below), every photo in this folder is a **placeholder** taken from the old site (heartbeattraining.net). All three look like stock photography and their licence is unknown. TODO(client): replace them with real training photos, or confirm that we may use them.

The originals are 1200 px wide, so each is stored at 1200 w and 800 w as WebP (no 1600 w version, because upscaling adds weight without detail). Alt text lives in `src/data/photos.js`.

| File | Source (old site) | Used for | Client to replace |
| --- | --- | --- | --- |
| `cpr-compressions-manikin-1200.webp`, `-800.webp` | `wp-content/uploads/2024/08/Copy-of-8-1.jpg` | Hero poster fallback, "Who we are" bento | Yes |
| `cpr-class-whiteboard-1200.webp`, `-800.webp` | `wp-content/uploads/elementor/thumbs/Copy-of-9-1-….jpg` (original `2024/08/Copy-of-9-1.jpg`) | First Aid category image, "Who we are" bento, About hero | Yes |
| `first-aid-kit-1200.webp`, `-800.webp` | `wp-content/uploads/elementor/thumbs/Copy-of-12-….jpg` (original `2024/08/Copy-of-12.jpg`) | OHS category image | Yes |

**Video posters (the client's own footage, not placeholders):** one frame from each learning video in `public/media/videos/` (from Arzaan's Drive folder, Nov 2026), saved as JPEG at the clip's own width and a smaller size. To replace a poster, export a new frame at the same sizes and keep the file names.

| File | Frame | Used for |
| --- | --- | --- |
| `video-first-aid-1024.jpg`, `-640.jpg` | `first-aid.mp4` at 13.0 s ("Be ready") | CPR & Emergency Response video poster |
| `video-ohs-1024.jpg`, `-640.jpg` | `ohs.mp4` at 24.5 s (team walking out) | Industrial & Workplace Safety video poster |
| `video-fire-576.jpg`, `-360.jpg` | `fire.mp4` at 3.4 s (extinguisher; portrait) | Fire Safety & Emergency Preparedness video poster |

Placeholder status lives in `src/data/photo-status.js`; `npm run check:content -- --strict` fails while a category photo is still listed there. The event gallery ("Training in action" on About and Home) has its own folder and manifest: `src/assets/gallery/MANIFEST.md`. The shot list for the client is `docs/content/photo-request.md`.

**Not taken from the old site, on purpose:**

- The client logos ("Copy of 1–10" PNGs), the accreditation logos, and the old Heartbeat logo and icon.
- The three promotional flyers (the UUID-named JPEGs). They contain prices, course names and third-party logos.
