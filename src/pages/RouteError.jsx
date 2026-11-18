import { lazy, Suspense } from 'react'

// The 404 page loads on demand, so its motif and copy stay out of the entry bundle.
const NotFound = lazy(() => import('@/pages/NotFound'))

/** Root error boundary: shows the 404 page (lazy), with an empty space while it loads. */
export default function RouteError() {
  return (
    <Suspense fallback={<div className="min-h-[60vh]" />}>
      <NotFound />
    </Suspense>
  )
}
