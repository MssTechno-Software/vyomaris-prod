import { FlaskConical, Landmark, Cpu, CodeXml, Lightbulb } from 'lucide-react'

/** Flat, category-coded cover art for articles (no stock imagery needed). */
const styles = {
  'SR&ED': { bg: 'bg-forest', fg: 'text-champagne', line: 'bg-white/15', icon: FlaskConical },
  'Software Funding': { bg: 'bg-champagne', fg: 'text-forest', line: 'bg-ink/10', icon: Landmark },
  Technology: { bg: 'bg-forest', fg: 'text-sage', line: 'bg-white/15', icon: Cpu },
  'Software Development': { bg: 'bg-navy', fg: 'text-champagne', line: 'bg-white/15', icon: CodeXml },
  'Business Innovation': { bg: 'bg-emerald', fg: 'text-white', line: 'bg-white/20', icon: Lightbulb },
}

export default function ArticleArt({ category, className = '' }) {
  const s = styles[category] ?? styles['SR&ED']
  return (
    <div aria-hidden className={`absolute inset-0 ${s.bg} ${className}`}>
      <div className="absolute inset-y-[18%] left-[8%] flex w-[42%] flex-col justify-center gap-[9%]">
        {[100, 82, 92, 60].map((w, i) => <span key={i} className={`block h-[6%] min-h-1.5 rounded-full ${s.line}`} style={{ width: `${w}%` }} />)}
      </div>
      <s.icon strokeWidth={1.1} className={`absolute right-[8%] top-1/2 size-[42%] -translate-y-1/2 ${s.fg}`} />
    </div>
  )
}
