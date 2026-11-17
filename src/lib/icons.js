import {
  BookOpen,
  Briefcase,
  CalendarCheck,
  CalendarX,
  CircleHelp,
  Flame,
  HeartPulse,
  Mail,
  Receipt,
  ShieldCheck,
  Users,
} from 'lucide-react'

// Icon names used in src/data → lucide components. Add an entry when data uses a new icon.
const icons = {
  BookOpen,
  Briefcase,
  CalendarCheck,
  CalendarX,
  Flame,
  HeartPulse,
  Mail,
  Receipt,
  ShieldCheck,
  Users,
}

export const getIcon = (name) => icons[name] ?? CircleHelp
