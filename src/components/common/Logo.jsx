import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

/**
 * Vyomaris logo. Every page uses this component. The artwork has no background and sits on light
 * grounds, in two versions:
 *  - header: mark and wordmark (the tagline is unreadable at this size)
 *  - footer: the full lockup with its tagline
 * The full-size masters are in src/assets/brand. To update the logo, regenerate the 1x/2x/3x files
 * in public/brand (WebP plus a PNG fallback) from those. The loader in index.html has its own cut-out
 * pieces, made by scripts/build-loader-art.py.
 */
const VERSIONS = {
  header: { files: ['vyomaris-header-60', 'vyomaris-header-120', 'vyomaris-header-180'], width: 178, height: 60 },
  footer: { files: ['vyomaris-full-light-420', 'vyomaris-full-light-840'], width: 420, height: 143 },
}
const srcSet = (files, ext) => files.map((f, i) => `/brand/${f}.${ext} ${i + 1}x`).join(', ')

export function LogoImage({ version = 'header', className = 'h-12 w-auto' }) {
  const { files, width, height } = VERSIONS[version]
  return (
    <picture>
      <source srcSet={srcSet(files, 'webp')} type="image/webp" />
      <img
        src={`/brand/${files[1]}.png`}
        srcSet={srcSet(files, 'png')}
        alt=""
        width={width}
        height={height}
        decoding="async"
        loading={version === 'footer' ? 'lazy' : undefined}
        data-header-logo={version === 'header' || undefined /* where the loader's logo lands: src/lib/preloader.js */}
        className={`${className} select-none`}
        draggable="false"
      />
    </picture>
  )
}

/** Brand logo linking home. Pass `full` for the lockup with the tagline. */
export default function Logo({ full = false, onClick }) {
  const { t } = useTranslation()
  // Header heights are measured so the row fits on one line: smaller on 320px phones, where the desktop
  // nav first appears, and beside the longer French nav.
  const size = full
    ? 'h-auto w-full max-w-[21rem]'
    : 'h-12 w-auto max-[22.4rem]:h-10 sm:h-[3.25rem] md:h-15 nav:h-[3.2rem] xl:h-15 xl:[:lang(fr)_&]:h-[2.9rem]'
  return (
    <Link to="/" onClick={onClick} aria-label={t('a11y.logoHome')} className="group inline-flex shrink-0 items-center">
      <LogoImage version={full ? 'footer' : 'header'} className={`${size} transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]`} />
    </Link>
  )
}
