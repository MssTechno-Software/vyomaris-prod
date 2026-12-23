import { Link } from 'react-router'

/**
 * Link to a section of the same page (`to="#id"`). It scrolls at once: the router only does so after it has
 * redrawn the page, which can take a second on a slow machine. It is still a router link, because a plain
 * #anchor counts as going back, and ScrollRestoration would then return the page to where it was.
 */
export default function JumpLink({ to, onClick, children, ...rest }) {
  const jump = (event) => {
    onClick?.(event)
    if (event.defaultPrevented || event.button || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    document.getElementById(to.slice(1))?.scrollIntoView()
  }
  return <Link to={to} onClick={jump} {...rest}>{children}</Link>
}
