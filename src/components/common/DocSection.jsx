/** A titled section in long-form service pages. */
export default function DocSection({ id, title, intro, children }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 border-t border-line py-16 first:border-t-0 first:pt-0 md:py-20">
      <h2 id={`${id}-h`} className="text-h2 max-w-2xl">{title}</h2>
      {intro && <p className="text-lead measure mt-6 text-slate">{intro}</p>}
      <div className="mt-10">{children}</div>
    </section>
  )
}
