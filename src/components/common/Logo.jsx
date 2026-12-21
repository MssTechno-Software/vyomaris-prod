import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

/**
 * Vyomaris logo, from public/Logo1.png (the master file: mark and wordmark in one lockup).
 * Optimised copies live in public/brand/logo-full-{56,112,168}.{webp,png}: trimmed, with 1x/2x/3x
 * sizes and WebP plus a PNG fallback. To update the logo, regenerate those files from the master;
 * every page uses this component.
 */
export function LogoImage({ className = 'h-10 w-auto' }) {
  return (
    <picture>
      <source srcSet="/brand/logo-full-56.webp 1x, /brand/logo-full-112.webp 2x, /brand/logo-full-168.webp 3x" type="image/webp" />
      <img
        src="/brand/logo-full-112.png"
        srcSet="/brand/logo-full-56.png 1x, /brand/logo-full-112.png 2x, /brand/logo-full-168.png 3x"
        alt=""
        width="194"
        height="56"
        decoding="async"
        className={`${className} select-none`}
        draggable="false"
      />
    </picture>
  )
}

/**
 * Brand logo linking home. The artwork's dark teal lettering needs a light ground, so on dark
 * surfaces (`light`) it sits on a small ivory plate and keeps its true brand colours.
 */
export default function Logo({ light = false, onClick }) {
  const { t } = useTranslation()
  return (
    <Link
      to="/"
      onClick={onClick}
      aria-label={t('a11y.logoHome')}
      className={`group inline-flex shrink-0 items-center ${light ? 'rounded-2xl bg-ivory px-4 py-2.5 shadow-[inset_0_1px_0_#fff]' : ''}`}
    >
      <LogoImage className="h-9 w-auto transition-transform duration-500 ease-out-expo group-hover:scale-[1.03] sm:h-10 md:h-11" />
    </Link>
  )
}
