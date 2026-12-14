/**
 * Layout wrapper kept as a single seam for entrance motion.
 * Deliberately static: the site spends its motion on one orchestrated moment
 * (the home hero) and on user-triggered feedback, not on per-section fade-ins.
 */
export default function Reveal({ as: Tag = 'div', delay, y, className, children, ...rest }) {
  return <Tag className={className} {...rest}>{children}</Tag>
}
