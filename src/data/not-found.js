import { site } from '@/data/site'

// 404 page copy (also shown for an unknown course or region). TODO(client): review wording.
export const notFoundPage = {
  title: `Page not found | ${site.name}`,
  code: '404',
  heading: 'This page has flatlined',
  text: 'The link may be out of date, or the page has moved. These will get you back on track:',
  home: 'Back home',
  courses: 'Browse courses',
  coursesTo: '/courses/sa',
  courseHeading: 'We couldn’t find that course',
  courseText: 'It may have been renamed. The full list is one click away:',
}
