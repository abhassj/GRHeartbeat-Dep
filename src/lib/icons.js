import {
  BookOpen,
  Briefcase,
  CalendarCheck,
  CircleHelp,
  Flame,
  GraduationCap,
  HeartPulse,
  ShieldCheck,
  Users,
} from 'lucide-react'

/*
 * Icon names used in src/data → lucide components. This map ships with the shared shell
 * (navbar menu, footer), so it holds only the category and stat icons. A component with its
 * own icons passes a small local map as the second argument, so those icons load with that
 * component's chunk instead of on every page.
 */
const icons = {
  BookOpen,
  Briefcase,
  CalendarCheck,
  Flame,
  GraduationCap,
  HeartPulse,
  ShieldCheck,
  Users,
}

export const getIcon = (name, local) => local?.[name] ?? icons[name] ?? CircleHelp
