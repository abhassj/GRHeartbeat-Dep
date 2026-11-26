import { sampleFounderQuote, sampleFounders, sampleTeam } from '@/data/fixtures/people.sample'
import { founderQuote, founders, team } from '@/data/people'
import { SAMPLES_ENABLED } from '@/lib/samples'

/*
 * About's people content: the real founder quote, founders and team once supplied
 * (data/people.js); otherwise the samples in development and demo builds; otherwise none.
 */
const useSamples = SAMPLES_ENABLED && !founderQuote && !founders.length && !team.length

export const getFounderQuote = () => founderQuote ?? (useSamples ? sampleFounderQuote : null)
export const getFounders = () => (founders.length || !useSamples ? founders : sampleFounders)
export const getTeam = () => (team.length || !useSamples ? team : sampleTeam)

export const hasPeople = () => getFounders().length > 0 || getTeam().length > 0

/** For the sample banner. */
export const isUsingSamplePeople = () => useSamples
