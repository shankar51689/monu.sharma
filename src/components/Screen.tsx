import { opt, ratio, isPhoneShot } from '@/lib/img'

/**
 * Shows an app image without cropping.
 * Phone screenshots get a device frame sized to the image's own aspect ratio;
 * logos and landscape images are shown whole on a white card.
 * Size it by height (e.g. className="h-64").
 */
export default function Screen({
  src,
  alt,
  className = '',
  eager = false,
}: {
  src: string
  alt: string
  className?: string
  eager?: boolean
}) {
  if (isPhoneShot(src)) {
    return (
      <div className={`phone shrink-0 ${className}`} style={{ aspectRatio: `1 / ${ratio(src)}`, padding: 6, borderRadius: 26 }}>
        <div className="phone-screen" style={{ borderRadius: 21 }}>
          <img src={opt(src)} alt={alt} loading={eager ? 'eager' : 'lazy'} />
        </div>
      </div>
    )
  }

  return (
    <div className={`shrink-0 grid place-items-center bg-surface border border-line rounded-2xl shadow-lift p-4 ${className}`}>
      <img
        src={opt(src)}
        alt={alt}
        loading={eager ? 'eager' : 'lazy'}
        className="max-w-full max-h-[380px] md:max-h-[440px] min-w-[160px] object-contain rounded-lg"
      />
    </div>
  )
}
