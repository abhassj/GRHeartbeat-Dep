// Shared by check:content (src/) and check:dist (dist/).
// Other training providers named or linked in the client's source document. Their names and
// domains must never appear on the site (docs/content/course-import-notes.md lists the removals).
export const FORBIDDEN_PROVIDERS = [
  { label: 'competitor: limegreentraining', pattern: /lime\s*green\s*training/i },
  { label: 'competitor: intrasafe', pattern: /intrasafe/i },
  { label: 'competitor: prospen', pattern: /prospen/i },
  { label: 'competitor: learnme', pattern: /learnme\b/i },
]
