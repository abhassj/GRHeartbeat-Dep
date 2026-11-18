import {
  BookOpen,
  Briefcase,
  Calculator,
  CalendarCheck,
  CalendarClock,
  CalendarX,
  CircleHelp,
  Flame,
  HeartPulse,
  Mail,
  MessagesSquare,
  Receipt,
  ShieldCheck,
  Users,
} from 'lucide-react'

// Icon names used in src/data → lucide components. Add an entry when data uses a new icon.
const icons = {
  BookOpen,
  Briefcase,
  Calculator,
  CalendarCheck,
  CalendarClock,
  CalendarX,
  Flame,
  HeartPulse,
  Mail,
  MessagesSquare,
  Receipt,
  ShieldCheck,
  Users,
}

export const getIcon = (name) => icons[name] ?? CircleHelp
