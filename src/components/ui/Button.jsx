import { Link } from 'react-router'
import JumpLink from '../common/JumpLink'
import { ArrowRight } from 'lucide-react'

const base =
  'group relative isolate inline-flex items-center justify-center gap-2 overflow-hidden rounded-full font-medium tracking-[-0.01em] transition-[filter,color,box-shadow,translate,scale] duration-500 ease-out-expo active:scale-[0.98] disabled:opacity-60 disabled:pointer-events-none whitespace-nowrap'
const sizes = { md: 'h-11 px-5 text-[0.95rem]', lg: 'h-14 px-7 text-[1.02rem]' }
const variants = {
  primary: 'gloss-blue text-white hover:-translate-y-0.5 hover:brightness-[0.94]',
  secondary: 'bg-white/85 text-ink shadow-[inset_0_1px_0_#fff,0_0_0_1px_rgb(22_56_107/0.1),0_10px_24px_-16px_rgb(22_56_107/0.35)] hover:-translate-y-0.5 hover:bg-white hover:text-blue-ink',
  quiet: 'h-auto! px-0! text-blue-ink hover:text-blue-deep rounded-none',
}

/** Polymorphic button: #section → JumpLink, `to` → router Link, `href` → anchor, else <button>. */
export default function Button({ to, href, variant = 'primary', size = 'md', arrow = false, className = '', children, ...rest }) {
  const cls = `${base} ${sizes[size]} ${variants[variant]} ${className}`
  // A soft sheen crosses the filled button on hover (transform only).
  const sheen = variant === 'primary'
  const content = (
    <>
      {sheen && (
        <span aria-hidden className="pointer-events-none absolute inset-y-0 -left-1/2 -z-10 w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/25 to-transparent opacity-0 transition-[transform,opacity] duration-700 ease-out-expo group-hover:translate-x-[300%] group-hover:opacity-100" />
      )}
      <span>{children}</span>
      {arrow && <ArrowRight aria-hidden className="size-4 transition-transform duration-300 ease-out-expo group-hover:translate-x-0.5" />}
    </>
  )
  const section = [to, href].find((l) => typeof l === 'string' && l.startsWith('#'))
  if (section) return <JumpLink to={section} className={cls} {...rest}>{content}</JumpLink>
  if (to) return <Link to={to} className={cls} {...rest}>{content}</Link>
  if (href) return <a href={href} className={cls} {...rest}>{content}</a>
  return <button type="button" className={cls} {...rest}>{content}</button>
}
