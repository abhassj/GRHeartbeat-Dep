// Shared by check:content (src/) and check:dist (dist/).
// Other training providers named or linked in the client's source document. Their names and
// domains must never appear on the site (docs/content/course-import-notes.md lists the removals).
// Client brief (Nov 2026): no city on the site, "South Africa" only. Checked in src/ (code and
// comments) and dist/.
export const FORBIDDEN_PLACES = [{ label: 'Durban (client brief: no city)', pattern: /durban/i }]

// Accreditations not yet confirmed by the client: development only, never in dist/.
export const UNCONFIRMED_ACCREDITATIONS = [
  { label: 'unconfirmed accreditation: MerSETA', pattern: /merseta/i },
  { label: 'unconfirmed accreditation: SAIOSH', pattern: /saiosh/i },
  { label: 'unconfirmed accreditation number 286/3/12/1', pattern: /286\/3\/12\/1/ },
]

export const FORBIDDEN_PROVIDERS = [
  { label: 'competitor: limegreentraining', pattern: /lime\s*green\s*training/i },
  { label: 'competitor: intrasafe', pattern: /intrasafe/i },
  { label: 'competitor: prospen', pattern: /prospen/i },
  { label: 'competitor: learnme', pattern: /learnme\b/i },
]
