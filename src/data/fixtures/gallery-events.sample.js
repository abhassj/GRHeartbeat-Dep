// SAMPLE event gallery for the demo build: not real events. Titles and dates are invented;
// the photos are stand-ins (three placeholder photos from the old site and stills from the
// client's own training videos). Used only while SAMPLES_ENABLED and there are no real
// events in data/gallery-events.js (lib/gallery.js). Files: src/assets/gallery/sample/
// <slug>/sample-<file>-<width>.webp. check:dist fails a normal production build containing
// the marker below or any "sample-" image.

export const SAMPLE_GALLERY_MARKER = 'gr-sample-gallery'

export const sampleGalleryEvents = [
  {
    sample: SAMPLE_GALLERY_MARKER,
    slug: 'first-aid-cpr-day',
    title: 'First aid & CPR training day',
    month: 3,
    year: 2026,
    type: 'first-aid',
    cover: 'sample-instructor-demonstrates-cpr',
    consentConfirmed: false,
    photos: [
      {
        file: 'sample-cpr-class-whiteboard',
        alt: 'A trainee checks a CPR manikin for breathing while the instructor points to the steps on a whiteboard',
        width: 1200,
        height: 1200,
        orientation: 'square',
        highlight: true,
        blur: 'data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAABQAgCdASoQABAAA4BaJbACdAD2PZjdz7a9MAAA/aoTfkXiIBUp3cY3+K6+hEWSKpRnYRp7AS3ZbLRcp6nu1JChcZ4uIT/duFNPMXHIEi1N7XBFeJn4AA==',
      },
      {
        file: 'sample-instructor-demonstrates-cpr',
        alt: 'An instructor demonstrates chest compressions on a manikin while a group of learners watches',
        width: 1024,
        height: 576,
        orientation: 'landscape',
        highlight: true,
        blur: 'data:image/webp;base64,UklGRkQAAABXRUJQVlA4IDgAAAAQAgCdASoQAAkAA4BaJYwCdAELzqVMSRwAAP67VpmwXgbfWGdkmy8R8iNXGo4DSniTn4YqNiAAAA==',
      },
      {
        file: 'sample-cpr-compressions-manikin',
        alt: 'Gloved hands giving chest compressions to a CPR training manikin',
        width: 1200,
        height: 1200,
        orientation: 'square',
        highlight: true,
        blur: 'data:image/webp;base64,UklGRmIAAABXRUJQVlA4IFYAAADwAQCdASoQABAAA4BaJbACdACp474w4gAA/i7fDRpAa2sfE1ACXKg3Tl388GCg/DB/GBGKI3nR1VLgnpTGWTGZ/4arY6ULm99SkSvt8KovEphGYAAAAA==',
      },
      {
        file: 'sample-cpr-practice-group',
        alt: 'An instructor practises chest compressions on a manikin during a first aid session',
        width: 716,
        height: 576,
        orientation: 'landscape',
        blur: 'data:image/webp;base64,UklGRkYAAABXRUJQVlA4IDoAAACwAQCdASoQAA0AA4BaJQBOgBBeF3cAAP6e9z7M+feXpUD3FqFuF4kT3sVJI26aQV//0LQfFoOmYAAA',
      },
      {
        file: 'sample-first-aid-kit-contents',
        alt: 'An open first aid kit with bandages, gloves, scissors and masks laid out on a table',
        width: 1200,
        height: 675,
        orientation: 'landscape',
        blur: 'data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAAAQAgCdASoQAAkAA4BaJbACdADcUse8wGQAAP6b8lBVM/7P47wXINWP6p/G2hy77gQ0yOeFLae8YmfNwcB2Cq9scNfE2wAA',
      },
    ],
  },
  {
    sample: SAMPLE_GALLERY_MARKER,
    slug: 'on-site-ohs-training',
    title: 'On-site OHS training',
    month: 5,
    year: 2026,
    type: 'ohs',
    cover: 'sample-ohs-classroom-session',
    consentConfirmed: false,
    photos: [
      {
        file: 'sample-ohs-classroom-session',
        alt: 'Workers in hard hats and high-visibility vests take part in a classroom safety session',
        width: 1024,
        height: 479,
        orientation: 'landscape',
        highlight: true,
        blur: 'data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAADQAQCdASoQAAcAA4BaJYwC7AEMRs+/IADLQnM232mYXkvuTzwU4R7ewmWKfYAxcUqB5c7OgAA=',
      },
      {
        file: 'sample-site-inspection-tablet',
        alt: 'A safety officer in a hard hat checks a tablet while walking through a workshop',
        width: 1024,
        height: 479,
        orientation: 'landscape',
        blur: 'data:image/webp;base64,UklGRjoAAABXRUJQVlA4IC4AAADwAQCdASoQAAcAA4BaJZQAAsaWe5hHAQAA/tGOzTRORz6a99dKu1NykTTx+AAA',
      },
      {
        file: 'sample-team-site-walk',
        alt: 'A team in hard hats and high-visibility vests walks across a work site with two managers',
        width: 1024,
        height: 479,
        orientation: 'landscape',
        highlight: true,
        blur: 'data:image/webp;base64,UklGRj4AAABXRUJQVlA4IDIAAACwAQCdASoQAAcAA4BaJQBOgCHn12TAAPlCS4/xKIXpXa1kg3Q6esSS3hGIw1i064AAAA==',
      },
      {
        file: 'sample-working-at-height-gantry',
        alt: 'Two workers in safety gear stand on a steel gantry above a harbour',
        width: 1024,
        height: 479,
        orientation: 'landscape',
        blur: 'data:image/webp;base64,UklGRkIAAABXRUJQVlA4IDYAAAAwAgCdASoQAAcAA4BaJZQAAuyyrw3/oidGAAD+oxG3YtqW1+njKOziJ89bSoydJehENJ3WAAA=',
      },
    ],
  },
  {
    sample: SAMPLE_GALLERY_MARKER,
    slug: 'fire-safety-evacuation',
    title: 'Fire safety & evacuation day',
    month: 8,
    year: 2026,
    type: 'fire',
    cover: 'sample-fire-extinguisher-station',
    consentConfirmed: false,
    photos: [
      {
        file: 'sample-aed-and-first-aid-cases',
        alt: 'An AED and a first aid case ready on a table',
        width: 576,
        height: 1024,
        orientation: 'portrait',
        blur: 'data:image/webp;base64,UklGRnYAAABXRUJQVlA4IGoAAAAQBACdASoQABwAPu1iqU2ppaOiMAgBMB2JZgCdAGlEInr5ShxC2l78eAD+90da4n1fir/T02dEXYRnU5iJccbxdDf3/JyVJUSiedLNMY6xlS9DhGlKyrbqShXuM9zokjaBvMypPKfr3AAA',
      },
      {
        file: 'sample-fire-extinguisher-station',
        alt: 'A fire extinguisher mounted on a wall below a fire-equipment sign',
        width: 576,
        height: 1024,
        orientation: 'portrait',
        highlight: true,
        blur: 'data:image/webp;base64,UklGRnwAAABXRUJQVlA4IHAAAADQAwCdASoQABwAPu1kqk2ppaQiMAgBMB2JQAALlf4q67sdlm4PFgAA/tTKOLjHxM2kbxOuzl1u3CgC4HYX/4fdxnjeGGuzQWog113nR4vnuRDDEUcq55pM9yM2B5WYa++lDo8RzJONKG0Aym+cyAAA',
      },
      {
        file: 'sample-warehouse-escape-route',
        alt: 'A clear warehouse aisle leading to an illuminated emergency exit sign',
        width: 576,
        height: 1024,
        orientation: 'portrait',
        blur: 'data:image/webp;base64,UklGRmoAAABXRUJQVlA4IF4AAADQAwCdASoQABwAPu1iqk2ppaQiMAgBMB2JZwDImBOVrKzfDkjJ3sAA9rYDmuT9aiNOVkVVXbKKaO3O13aN6V/S/XfXwbF2vuFQIQnKmyVkHpgtmRNwKhi1gKStAAAA',
      },
    ],
  },
]
