import { getKnowledgeTopic } from '../../data/knowledgeLab'

/**
 * Topic-coded cover art for Knowledge Lab (no stock imagery). A brand-colour field with soft light,
 * and a frosted "document" card floating on it: the same family as ArticleArt, in the Liquid Glass
 * treatment used across Knowledge Lab.
 */
const tones = {
  industry: { bg: 'bg-teal', glow: 'rgb(216 188 138 / 0.35)', card: 'glass-dark', ink: 'text-champagne', line: 'bg-white/25' },
  strategy: { bg: 'bg-forest', glow: 'rgb(230 238 232 / 0.30)', card: 'glass-dark', ink: 'text-champagne', line: 'bg-white/25' },
  finance: { bg: 'bg-navy', glow: 'rgb(57 125 104 / 0.55)', card: 'glass-dark', ink: 'text-champagne', line: 'bg-white/25' },
  market: { bg: 'bg-emerald', glow: 'rgb(241 230 209 / 0.40)', card: 'glass-dark', ink: 'text-white', line: 'bg-white/30' },
  cases: { bg: 'bg-champagne', glow: 'rgb(255 255 255 / 0.65)', card: 'glass', ink: 'text-forest', line: 'bg-forest/20' },
  leadership: { bg: 'bg-forest-deep', glow: 'rgb(216 188 138 / 0.30)', card: 'glass-dark', ink: 'text-champagne', line: 'bg-white/25' },
  publications: { bg: 'bg-sand', glow: 'rgb(255 255 255 / 0.75)', card: 'glass', ink: 'text-navy', line: 'bg-navy/15' },
}

export default function KnowledgeArt({ topic, className = '' }) {
  const s = tones[topic] ?? tones.finance
  const Icon = getKnowledgeTopic(topic)?.icon
  return (
    <div aria-hidden className={`absolute inset-0 overflow-hidden ${s.bg} ${className}`}>
      <div className="absolute -right-[15%] -top-[30%] h-[110%] w-[75%]" style={{ background: `radial-gradient(closest-side, ${s.glow}, transparent)` }} />
      <div className="absolute -bottom-[40%] -left-[10%] h-[90%] w-[60%]" style={{ background: `radial-gradient(closest-side, ${s.glow}, transparent)` }} />
      {/* Frosted document card */}
      <div className={`${s.card} absolute left-[9%] top-1/2 flex h-[58%] w-[46%] -translate-y-1/2 flex-col justify-center gap-[9%] rounded-[1.1rem] px-[6%]`}>
        {[100, 78, 90, 56].map((w, i) => <span key={i} className={`block h-[7%] min-h-1 rounded-full ${s.line}`} style={{ width: `${w}%` }} />)}
      </div>
      {Icon && <Icon strokeWidth={1.1} className={`absolute right-[9%] top-1/2 size-[36%] -translate-y-1/2 ${s.ink}`} />}
    </div>
  )
}
