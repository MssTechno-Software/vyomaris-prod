/** Small sentence-case context label. Use only where it adds orientation (long pages). */
export default function Eyebrow({ children, tone = 'dark', className = '' }) {
  const color = tone === 'light' ? 'text-gold' : 'text-gold-ink'
  return <p className={`text-[0.95rem] font-medium tracking-[-0.005em] ${color} ${className}`}>{children}</p>
}
