import { useEffect, useRef, useState } from 'react'
import { useTranslation } from 'react-i18next'
import { mediaKey } from '../../data/media'

const toneBg = {
  forest: 'bg-[linear-gradient(135deg,var(--color-forest),var(--color-emerald))]',
  navy: 'bg-[linear-gradient(135deg,var(--color-navy-deep),var(--color-teal))]',
  sand: 'bg-[linear-gradient(135deg,var(--color-sand),var(--color-champagne-soft))]',
  emerald: 'bg-[linear-gradient(135deg,var(--color-emerald),var(--color-forest))]',
}

const WIDTHS = [480, 768, 1080, 1440, 1920]
const isImgix = (src) => typeof src === 'string' && /images\.unsplash\.com|imgix\.net/.test(src)
const cdn = (src, w) => `${src}${src.includes('?') ? '&' : '?'}auto=format&fit=crop&q=72&w=${w}`

/**
 * Responsive, lazy-loaded photo from the central media config (src/data/media.js).
 * - Builds a srcset automatically for imgix-style CDNs (Unsplash); local files are used as-is.
 * - Fades in once decoded, over a brand-tone placeholder, so loading never shifts layout.
 * - If the image fails, the placeholder stays (optionally with `fallback` content).
 * Size the wrapper with `className` (e.g. an aspect ratio); the image always covers it.
 */
export default function SmartImage({ image, alt, sizes = '100vw', priority = false, className = '', imgClassName = '', fallback = null, decorative = false }) {
  const { t } = useTranslation('media')
  const [state, setState] = useState('loading')
  const ref = useRef(null)
  const src = image?.src

  // Cached images can finish before React attaches onLoad.
  useEffect(() => {
    const el = ref.current
    if (el?.complete && el.naturalWidth) setState('loaded')
  }, [src])

  const tone = toneBg[image?.tone] ?? toneBg.forest
  return (
    <div className={`relative overflow-hidden ${tone} ${className}`}>
      {src && state !== 'error' && (
        <img
          ref={ref}
          src={isImgix(src) ? cdn(src, 1440) : src}
          srcSet={isImgix(src) ? WIDTHS.map((w) => `${cdn(src, w)} ${w}w`).join(', ') : undefined}
          sizes={sizes}
          alt={decorative ? '' : (alt ?? (image.alt ? t(mediaKey.get(image) ?? '', { defaultValue: image.alt }) : ''))}
          aria-hidden={decorative || undefined}
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          decoding="async"
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
          className={`absolute inset-0 h-full w-full object-cover transition-[opacity,transform] duration-[1.2s] ease-out-expo ${state === 'loaded' ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      )}
      {state === 'error' && fallback}
    </div>
  )
}
