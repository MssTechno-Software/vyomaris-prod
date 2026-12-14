import { Cpu, Rocket, Microscope, HeartPulse, Factory, Briefcase } from 'lucide-react'

/** Sector structure; text is translated (industries namespace, `items`). Sectors listed here are PROPOSED and should be confirmed by Vyomoris before launch. */
export const industries = [
  {
    id: 'technology',
    icon: Cpu,
  },
  {
    id: 'startups',
    icon: Rocket,
  },
  {
    id: 'research',
    icon: Microscope,
  },
  {
    id: 'healthcare',
    icon: HeartPulse,
  },
  {
    id: 'manufacturing',
    icon: Factory,
  },
  {
    id: 'professional',
    icon: Briefcase,
  },
]
