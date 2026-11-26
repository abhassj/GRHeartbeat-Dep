import { confirmedCount, eventCount } from '@/data/gallery-events?gallery-summary'
import { sampleGallery } from '@/lib/gallery-samples'
import { SAMPLES_ENABLED } from '@/lib/samples'

/*
 * Light questions about the About event gallery, answered from the ?gallery-summary counts
 * (vite.config.js) so callers never load the gallery data itself.
 */

/**
 * Whether the event gallery has anything to show: a normal production build needs a
 * consent-confirmed event; development and demo builds show any event, or the samples.
 */
export const hasGallery = () =>
  SAMPLES_ENABLED ? eventCount > 0 || sampleGallery.events.length > 0 : confirmedCount > 0

/** For the sample banner: the gallery shows samples (development and demo builds only). */
export const isUsingSampleGallery = () => SAMPLES_ENABLED && eventCount === 0
