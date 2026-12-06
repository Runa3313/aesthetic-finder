import { useState } from 'react'
import { photoSrcSet, photoUrl, type ImageSize, type PhotoKey } from '../data/images'
import { Bow } from './Decor'

interface SmartImageProps {
  photo: PhotoKey
  alt: string
  size: ImageSize
  className?: string
  imgClassName?: string
  eager?: boolean
  /** Use a single src (no srcset) — used for the PNG export card. */
  single?: boolean
}

/**
 * Image with a shimmer while loading and an elegant fallback if the photo
 * fails — never a broken image icon.
 */
export function SmartImage({ photo, alt, size, className = '', imgClassName = '', eager = false, single = false }: SmartImageProps) {
  const [state, setState] = useState<'loading' | 'loaded' | 'error'>('loading')

  return (
    <div className={`relative overflow-hidden bg-blush/50 ${className}`}>
      {state === 'loading' && <div className="shimmer absolute inset-0" aria-hidden="true" />}
      {state === 'error' ? (
        <div role="img" aria-label={alt} className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-blush via-paper to-lavender p-3 text-center text-rose-deep">
          <Bow size={30} />
          <span className="font-script text-base italic leading-tight text-ink-soft">{alt}</span>
        </div>
      ) : (
        <img
          src={photoUrl(photo, size)}
          srcSet={single ? undefined : photoSrcSet(photo, size)}
          alt={alt}
          width={size.w}
          height={size.h}
          loading={eager ? 'eager' : 'lazy'}
          decoding="async"
          crossOrigin="anonymous"
          draggable={false}
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
          className={`h-full w-full object-cover ${single ? '' : 'transition-opacity duration-700'} ${state === 'loaded' ? 'opacity-100' : 'opacity-0'} ${imgClassName}`}
        />
      )}
    </div>
  )
}
