import { cx } from '@/lib/cx'

/** Shared shell for the course-list cards (ProgrammeCard, AcceleratorCard): one family. */
export const listCardClass = (accent = 'red') =>
  cx(
    'group relative flex h-full flex-col rounded-card border border-line bg-white',
    'shadow-[0_1px_2px_rgb(26_26_26/0.04),0_2px_10px_rgb(26_26_26/0.04)]',
    'transition-[translate,box-shadow,border-color] duration-300 ease-out',
    'hover:-translate-y-0.5 hover:shadow-card focus-within:-translate-y-0.5',
    accent === 'navy' ? 'hover:border-navy/30' : 'hover:border-pulse-red/30',
    'has-[a:focus-visible]:outline-2 has-[a:focus-visible]:outline-offset-2 has-[a:focus-visible]:outline-pulse-red',
  )
