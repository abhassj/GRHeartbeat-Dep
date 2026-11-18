import PagePlaceholder from '@/components/ui/PagePlaceholder'
import { about } from '@/data/about'

// Placeholder until Phase 6; already shows the confirmed intro line (13+ years).
export default function About() {
  return <PagePlaceholder title="About Us" description={about.hero.intro} />
}
