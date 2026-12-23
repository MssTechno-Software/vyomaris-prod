/** Small sentence-case context label. Use only where it adds orientation (long pages). */
export default function Eyebrow({ children, className = '' }) {
  return <p className={`text-[0.95rem] font-medium tracking-[-0.005em] text-gold-ink ${className}`}>{children}</p>
}
