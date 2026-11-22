// Learning videos for the "Why it matters" section (Phase 4).
// This file must not import anything: the Node content check reads it.
//
// Source: Arzaan's Drive folder "heartbeat docs vids and caption" (Nov 2026): three clips
// plus captions.pdf. title, tagline and description are copied from captions.pdf verbatim.
//
// Playback (lib/videos.js + components/media/VideoFacade.jsx). A video plays when it has
// EITHER a self-hosted file (media) OR a YouTube ID; with neither it shows the poster and a
// "Video coming soon" chip (no player, nothing clickable). Never invent an ID or a file.
//
// - media: the clip in public/media/videos/, served as-is. The originals were already
//   web-ready H.264 + AAC; they were only remuxed (no re-encode, so no quality loss) to drop
//   WhatsApp's metadata. Nothing is downloaded until the visitor presses play.
//   width/height are the displayed size: a portrait clip is letterboxed in the 16:9 player.
// - poster: the video's OWN poster photo id from src/data/photos.js (a frame of the clip),
//   never a category photo (lib/photo-plan.js and test:courses enforce it).
// - transcript: text alternative (what is on screen, including on-screen text), shown under
//   the player. Written from the frames. TODO(client): if a clip has a voiceover, add its
//   words (or a captions .vtt file in `captions`); none of the clips has spoken words that
//   we know of.
// - captions: optional captions file (.vtt in public/media/videos/), or null.
// - relatedCategory: a category id from categories.js (links to that course list)

export const videoLabels = {
  comingSoon: 'Video coming soon',
  play: (title, length) => `Play video: ${title}${length ? ` (${length})` : ''}`,
  relatedCourses: 'Related courses',
  transcript: 'Read the transcript',
}

export const videos = [
  {
    id: 'first-aid',
    title: 'CPR & Emergency Response',
    tagline: 'Confidence Is Built Before an Emergency Happens.',
    description:
      'When every second counts, knowing how to respond can make all the difference. Heartbeat Training Academy & Consulting provides practical first-aid, CPR and emergency-response training, helping individuals and organisations develop the skills and confidence to act when it matters most.',
    relatedCategory: 'first-aid',
    media: {
      src: '/media/videos/first-aid.mp4', // "WhatsApp Video 2026-11-18 at 11.30.00 AM.mp4"
      type: 'video/mp4',
      width: 1024,
      height: 576,
      duration: 17.5,
    },
    poster: 'videoFirstAid',
    transcript:
      'A trainer in a Heartbeat shirt stands in a bright training room beside a CPR manikin and a defibrillator. On screen: "When every second counts." He demonstrates chest compressions on the manikin while two trainees watch. On screen: "Training makes the difference." A trainee practises compressions with the trainer guiding her. On screen: "Be prepared. Be confident. Be ready." The video ends on the Heartbeat Training Academy & Consulting logo: "For all your health and safety training."',
    captions: null,
    youtubeId: null,
  },
  {
    id: 'ohs',
    title: 'Industrial & Workplace Safety',
    tagline: 'Protecting People. Strengthening Workplaces.',
    description:
      'From industrial facilities to high-risk working environments, safety begins with preparation. Heartbeat Training Academy & Consulting delivers specialised health and safety training, including risk assessment, working at heights and workplace hazard awareness, helping organisations create safer, more responsible and better-prepared working environments.',
    relatedCategory: 'ohs',
    media: {
      src: '/media/videos/ohs.mp4', // "WhatsApp Video 2026-11-18 at 11.31.23 AM.mp4"
      type: 'video/mp4',
      width: 1024,
      height: 576,
      duration: 44,
    },
    poster: 'videoOhs',
    // TODO(client): the end card shows "Call 067 132 2940", a number that is not on the site.
    transcript:
      'Two workers in hard hats and high-visibility vests stand on a steel structure above a harbour at sunrise. A safety harness clips onto a lifeline, and a red heartbeat line traces across the scene. In a smoky workshop, a worker with a tablet walks past welding as hazard warning signs light up around her. A manager looks out over a meeting room, and the heartbeat line runs across a stack of safety files. Workers fit their harnesses, then sit in a safety training class. A team of workers and managers walks out of a plant together. End card: the Heartbeat Training Academy & Consulting logo, "For all your health and safety training". Call 067 132 2940. WhatsApp 074 461 3719. heartbeattraining@live.com.',
    captions: null,
    youtubeId: null,
  },
  {
    id: 'fire',
    title: 'Fire Safety & Emergency Preparedness',
    tagline: 'The Right Knowledge. The Right Response.',
    description:
      'Effective workplace safety goes beyond having the right equipment. From fire prevention and emergency procedures to first aid and protective measures, Heartbeat Training Academy & Consulting equips individuals and teams with essential safety knowledge, promoting a culture of awareness, prevention and preparedness.',
    relatedCategory: 'emergency-response',
    media: {
      src: '/media/videos/fire.mp4', // "WhatsApp Video 2026-11-18 at 9.38.06 PM.mp4" (portrait)
      type: 'video/mp4',
      width: 576,
      height: 1024,
      duration: 13.5,
    },
    poster: 'videoFire',
    // TODO(client): the logo in this clip reads "CONSEUTING" (typo, baked into the video).
    transcript:
      'A red heartbeat line runs across a fire alarm call point. An emergency kit and a defibrillator sit on a white bench. A fire extinguisher with a Heartbeat label hangs on the wall below a fire-equipment sign. Hard hats and high-visibility vests hang in a row, and a warehouse aisle leads to an emergency exit sign. The heartbeat line beats across a dark screen and becomes the Heartbeat Training Academy & Consulting logo: "For all your health and safety training". End card: 074 461 3719, 084 011 6596, heartbeattraining@live.com.',
    captions: null,
    youtubeId: null,
  },
]
