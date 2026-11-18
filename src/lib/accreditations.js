import { unconfirmedAccreditations } from '@/data/fixtures/accreditations.unconfirmed'
import { site } from '@/data/site'
import { getRegionFacts } from '@/lib/courses'

/*
 * Accreditations to show. Production: confirmed items only (site.accreditations with
 * confirmed: true). Development also lists the unconfirmed bodies from the old website,
 * marked as such. The ternary folds at build time, so production bundles never contain them.
 */
const unconfirmed = import.meta.env.DEV ? unconfirmedAccreditations : []

/** The QCTO description is computed from the course data, never hand-written. */
function describe(item) {
  if (item.id !== 'qcto') return item.description
  const facts = getRegionFacts('sa')
  return facts.programmes ? { programmes: facts.programmes, levels: facts.levels } : null
}

export const getAccreditations = () =>
  [...site.accreditations.filter((item) => item.confirmed), ...unconfirmed].map((item) => ({
    ...item,
    description: describe(item),
    reference: item.id === 'qcto' ? site.qctoProviderNumber : item.reference,
  }))

/** Short monogram for a body without a logo file: "QCTO", "SAIOSH", "MSETA", "DL". */
export function monogram(item) {
  if (item.name.length <= 6) return item.name.toUpperCase()
  const words = item.name.split(/\s+/).filter((word) => /^[A-Z]/.test(word))
  if (words.length > 1) return words.map((word) => word[0]).join('')
  return item.name.replace(/[^A-Z]/g, '')
}
