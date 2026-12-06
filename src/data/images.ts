/**
 * Image layer.
 *
 * All photo metadata lives in `photo-manifest.json` (source page, photographer,
 * license, alt text, which aesthetic/section uses it). This file turns a
 * manifest key into a URL:
 *
 *  1. If a local copy exists in `src/assets/photos/<key>.jpg` (created by
 *     `npm run images:download`), that bundled file is used — fastest and
 *     fully independent of third-party URLs.
 *  2. Otherwise the photo is served from Unsplash's image CDN with explicit
 *     sizing and cropping.
 */
import manifest from './photo-manifest.json'

export type PhotoKey = keyof typeof manifest.photos

export interface PhotoMeta {
  unsplashId: string
  alt: string
  photographer: string
  source: string
  license: string
  aesthetic: string
  section: string
  usedIn: string
}

export const PHOTOS = manifest.photos as Record<PhotoKey, PhotoMeta>

export interface ImageSize {
  w: number
  h: number
}

// Vite bundles any downloaded photos; with none present this is simply {}.
const localFiles = import.meta.glob('../assets/photos/*.jpg', { eager: true, query: '?url', import: 'default' }) as Record<string, string>
const LOCAL: Partial<Record<string, string>> = Object.fromEntries(
  Object.entries(localFiles).map(([path, url]) => [path.split('/').pop()!.replace(/\.jpg$/, ''), url]),
)

export function hasLocalPhoto(key: PhotoKey): boolean {
  return Boolean(LOCAL[key])
}

export function photoAlt(key: PhotoKey): string {
  return PHOTOS[key].alt
}

/** URL for a photo at (roughly) the given display size. */
export function photoUrl(key: PhotoKey, size: ImageSize = { w: 600, h: 750 }, quality = 72): string {
  const local = LOCAL[key]
  if (local) return local
  const id = PHOTOS[key].unsplashId
  return `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&crop=faces,center&w=${size.w}&h=${size.h}&q=${quality}`
}

/** Responsive 1x/2x srcset (CDN only — a local file is already high-res). */
export function photoSrcSet(key: PhotoKey, size: ImageSize, quality = 72): string | undefined {
  if (LOCAL[key]) return undefined
  return `${photoUrl(key, size, quality)} 1x, ${photoUrl(key, { w: size.w * 2, h: size.h * 2 }, quality - 10)} 2x`
}

/** Landing page collage — a little preview of every aesthetic. */
export const LANDING_COLLAGE: PhotoKey[] = [
  'land-ribbon-headpiece',
  'land-perfume-flowers',
  'land-iced-matcha',
  'land-blossom-outfit',
  'land-rose-market',
  'land-gold-necklace',
  'land-ballet-shoes',
  'land-paris-corner',
  'land-window-seat-book',
  'land-blush-powder',
  'land-satin-bow',
]
