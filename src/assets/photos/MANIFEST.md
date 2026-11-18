# Photo manifest

Every photo in this folder is a **placeholder** taken from the old site (heartbeattraining.net). All three look like stock photography and their licence is unknown. TODO(client): replace them with real training photos, or confirm that we may use them.

The originals are 1200 px wide, so each is stored at 1200 w and 800 w as WebP (no 1600 w version, because upscaling adds weight without detail). Alt text lives in `src/data/photos.js`.

| File | Source (old site) | Used for | Client to replace |
| --- | --- | --- | --- |
| `cpr-compressions-manikin-1200.webp`, `-800.webp` | `wp-content/uploads/2024/08/Copy-of-8-1.jpg` | Hero poster fallback, "Who we are" bento, "Training in action" gallery | Yes |
| `cpr-class-whiteboard-1200.webp`, `-800.webp` | `wp-content/uploads/elementor/thumbs/Copy-of-9-1-….jpg` (original `2024/08/Copy-of-9-1.jpg`) | First Aid category image, "Who we are" bento, first-aid video poster, gallery | Yes |
| `first-aid-kit-1200.webp`, `-800.webp` | `wp-content/uploads/elementor/thumbs/Copy-of-12-….jpg` (original `2024/08/Copy-of-12.jpg`) | OHS category image, OHS video poster, gallery | Yes |

Placeholder status lives in `src/data/photo-status.js`; `npm run check:content -- --strict` fails while a gallery or category photo is still listed there. The shot list for the client is `docs/content/photo-request.md`.

**Not taken from the old site, on purpose:**

- The client logos ("Copy of 1–10" PNGs), the accreditation logos, and the old Heartbeat logo and icon.
- The three promotional flyers (the UUID-named JPEGs). They contain prices, course names and third-party logos.
