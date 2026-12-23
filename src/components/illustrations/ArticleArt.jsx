import { Cpu, FlaskConical, Landmark, Lightbulb } from 'lucide-react'
import TopicArt from './TopicArt'

const styles = {
  'SR&ED': { tone: 'sky', icon: FlaskConical },
  'Startup Funding': { tone: 'gold', icon: Landmark },
  Technology: { tone: 'pearl', icon: Cpu },
  'Business Innovation': { tone: 'gold', icon: Lightbulb },
}

/** Cover for an Insights article, coloured by its category. */
export default function ArticleArt({ category, className = '' }) {
  return <TopicArt {...(styles[category] ?? styles['SR&ED'])} className={className} />
}
