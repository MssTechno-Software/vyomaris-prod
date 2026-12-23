import { getKnowledgeTopic } from '../../data/knowledgeLab'
import TopicArt from './TopicArt'

const tones = { industry: 'pearl', strategy: 'sky', finance: 'pearl', market: 'sky', cases: 'gold', leadership: 'gold', publications: 'sky' }

/** Cover for a Knowledge Lab piece, coloured by its topic. */
export default function KnowledgeArt({ topic, className = '' }) {
  return <TopicArt icon={getKnowledgeTopic(topic)?.icon} tone={tones[topic]} className={className} />
}
