import { createBrowserRouter, redirect } from 'react-router'
import { enquiryPath } from '@/data/forms'
import RootLayout from '@/components/layout/RootLayout'
import RouteError from '@/pages/RouteError'

// Pages are code-split: each route's module loads only when it is first visited.
const page = (load) => async () => ({ Component: (await load()).default })

export const router = createBrowserRouter([
  {
    path: '/',
    Component: RootLayout,
    ErrorBoundary: RouteError,
    children: [
      { index: true, lazy: page(() => import('@/pages/Home')) },
      { path: 'courses/:region', lazy: page(() => import('@/pages/CoursesRegion')) },
      { path: 'courses/:region/:slug', lazy: page(() => import('@/pages/CourseDetail')) },
      // About ends with the enquiry form and contact options, so it skips the final CTA band.
      {
        path: 'about',
        handle: { finalCta: false },
        lazy: page(() => import('@/pages/About')),
      },
      // The enquiry form lives on About (Nov 2026). /contact stays as a redirect so old links,
      // bookmarks and /contact?course=<slug> still land on the form with the course selected.
      {
        path: 'contact',
        loader: ({ request }) =>
          redirect(enquiryPath(new URL(request.url).searchParams.get('course'))),
      },
      { path: 'privacy', lazy: page(() => import('@/pages/Privacy')) },
      // Internal component catalogue: unlinked and noindex. Remove before launch (Phase 8).
      { path: 'styleguide', lazy: page(() => import('@/pages/Styleguide')) },
      { path: '*', lazy: page(() => import('@/pages/NotFound')) },
    ],
  },
])
