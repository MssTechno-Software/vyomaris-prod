import { useTranslation } from 'react-i18next'
import { Link } from 'react-router'

/**
 * Vyomaris logo. Every page uses this component. The artwork has no background, so there is one
 * version per ground:
 *  - header: mark and wordmark for light surfaces (the tagline is unreadable at this size)
 *  - footer: the full lockup with its tagline, in the original colours, for dark surfaces
 * The full-size masters are in src/assets/brand. To update the logo, regenerate the 1x/2x/3x files
 * in public/brand (WebP plus a PNG fallback) from those. The preloader in index.html uses the
 * light full lockup directly.
 */
const VERSIONS = {
  header: { files: ['vyomaris-header-60', 'vyomaris-header-120', 'vyomaris-header-180'], width: 178, height: 60 },
  footer: { files: ['vyomaris-full-dark-340', 'vyomaris-full-dark-680', 'vyomaris-full-dark-1020'], width: 340, height: 129 },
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
        className={`${className} select-none`}
        draggable="false"
      />
    </picture>
  )
}

/** Brand logo linking home. Pass `light` on dark surfaces for the light-lettered full lockup. */
export default function Logo({ light = false, onClick }) {
  const { t } = useTranslation()
  // Header heights are measured so the row fits on one line: smaller on 320px phones, where the desktop
  // nav first appears, and beside the longer French nav.
  const size = light
    ? 'h-auto w-full max-w-[21rem]'
    : 'h-12 w-auto max-[22.4rem]:h-10 sm:h-[3.25rem] md:h-15 nav:h-[3.2rem] xl:h-15 xl:[:lang(fr)_&]:h-[2.9rem]'
  return (
    <Link to="/" onClick={onClick} aria-label={t('a11y.logoHome')} className="group inline-flex shrink-0 items-center">
      <LogoImage version={light ? 'footer' : 'header'} className={`${size} transition-transform duration-500 ease-out-expo group-hover:scale-[1.03]`} />
    </Link>
  )
}
