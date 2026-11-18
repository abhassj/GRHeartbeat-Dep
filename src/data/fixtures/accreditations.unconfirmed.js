// DEVELOPMENT ONLY. Accreditations listed on the old website, not yet confirmed by the client
// for the rebrand. lib/accreditations.js shows them (with an "Unconfirmed" chip) only in
// development builds; check:dist fails if any of these names or numbers reaches dist/.
// TODO(client): confirm names, numbers, the registered entity and logo files (see
// docs/content/client-confirmations.md). The Department of Labour is now the Department of
// Employment and Labour.

export const unconfirmedAccreditations = [
  {
    id: 'merseta',
    name: 'MerSETA',
    body: 'Manufacturing, Engineering and Related Services SETA',
    reference: '17-QA/ACC/2367/21',
    description: null,
    logo: null,
    confirmed: false,
    source: 'old website',
  },
  {
    id: 'dol',
    name: 'Department of Labour',
    body: 'Department of Employment and Labour',
    reference: 'C.I.NR 286/3/12/1',
    description: null,
    logo: null,
    confirmed: false,
    source: 'old website',
  },
  {
    id: 'saiosh',
    name: 'SAIOSH',
    body: 'South African Institute of Occupational Safety and Health (corporate member)',
    reference: null,
    description: null,
    logo: null,
    confirmed: false,
    source: 'old website',
  },
]
