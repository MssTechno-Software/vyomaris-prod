import { Link } from 'react-router'
import { ArrowRight } from 'lucide-react'

const base =
  'group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium tracking-[-0.01em] transition-[background-color,color,box-shadow,transform] duration-500 ease-out-expo active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none whitespace-nowrap'
const sizes = { md: 'h-11 px-5 text-[0.95rem]', lg: 'h-14 px-7 text-[1.02rem]' }
const variants = {
  primary: 'bg-forest text-white shadow-soft hover:-translate-y-0.5 hover:bg-forest-deep hover:shadow-lift',
  secondary: 'bg-white/80 text-ink ring-1 ring-ink/15 backdrop-blur hover:-translate-y-0.5 hover:bg-white hover:ring-ink/35 hover:shadow-soft',
  champagne: 'bg-champagne text-ink hover:-translate-y-0.5 hover:bg-[#e3cb9f] shadow-[0_10px_30px_-12px_rgb(0_0_0/0.45)] hover:shadow-[0_18px_40px_-14px_rgb(0_0_0/0.5)]',
  outlineLight: 'text-white ring-1 ring-white/40 backdrop-blur-sm hover:-translate-y-0.5 hover:bg-white/10 hover:ring-white/70',
  quiet: 'h-auto! px-0! text-forest hover:text-forest-deep rounded-none',
}

/** Polymorphic button: `to` → router Link, `href` → anchor, else <button>. */
export default function Button({ to, href, variant = 'primary', size = 'md', arrow = false, className = '', children, ...rest }) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`
  // A soft sheen crosses filled buttons on hover (transform only).
  const sheen = variant === 'primary' || variant === 'champagne'
  const content = (
    <>
      {sheen && (
        <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 -z-10 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-[transform,opacity] duration-700 ease-out-expo group-hover:translate-x-[300%] group-hover:opacity-100" />
      )}
      <span>{children}</span>
      {arrow && <ArrowRight aria-hidden className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5" />}
    </>
  )
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{content}</a>
  return <button type="button" className={cls} {...rest}>{content}</button>
}
