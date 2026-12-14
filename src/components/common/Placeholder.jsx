import i18n from '../../i18n'

/** Marks replaceable placeholder copy so it is easy to find before launch. */
export default function Placeholder({ children }) {
  return (
    <span className="placeholder-mark" title={i18n.t('placeholderTitle')}>
      {children}
    </span>
  )
}

export function PlaceholderNote({ children, className = '' }) {
  return (
    <p className={`inline-flex items-center gap-2 rounded-full bg-gold-soft/70 px-3 py-1 text-xs font-medium text-gold-ink ${className}`}>
      <span aria-hidden className="size-1.5 rounded-full bg-gold" />
      {children}
    </p>
  )
}
