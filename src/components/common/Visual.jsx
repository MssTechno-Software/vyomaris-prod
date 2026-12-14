/**
 * Photo slot with an illustrated fallback.
 * Drop a licensed photo into src/assets/photos/ named after the slot
 * (e.g. hero.jpg, about.webp) and it replaces the illustration automatically.
 */
const photos = import.meta.glob('../../assets/photos/*.{jpg,jpeg,png,webp,avif}', { eager: true, query: '?url', import: 'default' })

function findPhoto(slot) {
  const hit = Object.entries(photos).find(([path]) => path.split('/').pop().split('.')[0] === slot)
  return hit?.[1]
}

export default function Visual({ slot, alt, fallback, className = '', imgClassName = 'h-full w-full object-cover', priority = false }) {
  const src = slot ? findPhoto(slot) : null
  if (src) {
    return (
      <div className={`overflow-hidden ${className}`}>
        <img src={src} alt={alt} className={imgClassName} loading={priority ? 'eager' : 'lazy'} decoding="async" fetchPriority={priority ? 'high' : 'auto'} />
      </div>
    )
  }
  return <div className={className}>{fallback}</div>
}
