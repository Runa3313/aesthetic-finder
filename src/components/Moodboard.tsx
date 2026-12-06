import type { CSSProperties } from 'react'
import type { AestheticProfile } from '../data/aesthetics'
import type { ImageSize } from '../data/images'
import { SmartImage } from './SmartImage'
import { HeartLine, Sparkle } from './Decor'

/**
 * Art-directed scrapbook collage.
 *
 * Slot letters map to `grid-template-areas` in index.css (.moodboard-grid):
 *   h = hero, a–i = supporting photos, n = pinned handwritten note.
 * The desktop layout is a 6×12 grid, the mobile layout a 4-column stack —
 * both close up with no gaps.
 */
type Slot = {
  area: string
  size: ImageSize
  /** Where the handwritten label sits, if any. */
  label?: 'bl' | 'br' | 'tl' | 'tr'
  tape?: string
  tilt?: string
  star?: string
}

const SLOTS: Slot[] = [
  { area: 'h', size: { w: 960, h: 1100 }, label: 'bl', tape: 'left-10 -top-3 -rotate-6' },
  { area: 'a', size: { w: 640, h: 760 }, label: 'tr', star: '-right-2 -bottom-2' },
  { area: 'b', size: { w: 420, h: 520 }, tape: 'left-1/2 -top-2.5 -translate-x-1/2 rotate-3', tilt: 'md:rotate-[1.2deg]' },
  { area: 'c', size: { w: 420, h: 520 }, label: 'bl' },
  { area: 'd', size: { w: 640, h: 560 }, label: 'br', tilt: 'md:-rotate-[0.6deg]' },
  { area: 'e', size: { w: 420, h: 680 }, tape: 'right-4 -top-2.5 rotate-12', label: 'bl' },
  { area: 'f', size: { w: 560, h: 720 }, label: 'tl', star: '-left-2 -top-2' },
  { area: 'g', size: { w: 900, h: 720 }, tape: 'left-12 -top-3 -rotate-3', label: 'br' },
  { area: 'i', size: { w: 420, h: 560 }, label: 'tr', tilt: 'md:rotate-[0.8deg]' },
]

const LABEL_POS: Record<NonNullable<Slot['label']>, string> = {
  bl: 'left-3 bottom-3 -rotate-2',
  br: 'right-3 bottom-3 rotate-1',
  tl: 'left-3 top-3 rotate-1',
  tr: 'right-3 top-3 -rotate-1',
}

export function Moodboard({ profile }: { profile: AestheticProfile }) {
  const { accent, accentSoft } = profile.theme
  const tapeStyle: CSSProperties = { background: `${accentSoft}d9` }

  return (
    <figure className="m-0">
      <div className="paper-texture relative rounded-[28px] border border-line/70 p-3 shadow-soft sm:p-5 md:p-7" style={{ background: '#FFFCFA' }}>
        <div className="moodboard-grid">
          {profile.moodboard.slice(0, 9).map((tile, i) => {
            const slot = SLOTS[i]
            const hero = i === 0
            return (
              <div
                key={tile.image}
                className={`animate-rise relative ${slot.tilt ?? ''}`}
                style={{ gridArea: slot.area, animationDelay: `${i * 70}ms` }}
              >
                {slot.tape && <span className={`tape ${slot.tape}`} style={tapeStyle} aria-hidden="true" />}
                {slot.star && <Sparkle className={`absolute z-10 ${slot.star}`} size={14} color={accent} />}
                <div className={`group h-full overflow-hidden shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift ${hero ? 'rounded-[22px]' : 'rounded-[16px]'}`}>
                  <SmartImage
                    photo={tile.image}
                    alt={tile.caption}
                    size={slot.size}
                    eager={i < 4}
                    className="h-full"
                    imgClassName="transition-transform duration-[1.2s] ease-out group-hover:scale-[1.04]"
                  />
                </div>
                {slot.label && (
                  <span
                    className={`pointer-events-none absolute z-10 rounded-[3px] bg-[#FFFDF8]/92 px-2.5 pb-1 pt-0.5 font-script italic leading-none text-ink shadow-[0_1px_3px_rgb(64_52_58/0.12)] ${
                      hero ? 'text-[19px] sm:text-[22px]' : 'text-[15px] sm:text-[16px]'
                    } ${LABEL_POS[slot.label]}`}
                  >
                    {tile.caption}
                  </span>
                )}
              </div>
            )
          })}

          {/* pinned handwritten note */}
          <div
            className="animate-rise relative flex items-center justify-center rounded-[6px] px-4 text-center shadow-[0_2px_6px_rgb(64_52_58/0.08)] md:-rotate-1"
            style={{ gridArea: 'n', background: '#FBF5EA', animationDelay: '650ms' }}
          >
            <span className="absolute -top-1.5 left-1/2 h-3 w-3 -translate-x-1/2 rounded-full shadow-sm" style={{ background: accent }} aria-hidden="true" />
            <p className="font-script text-[17px] italic leading-tight text-ink sm:text-[19px]">
              {profile.scrapbookNote}
              <HeartLine size={13} className="ml-1.5 inline-block align-[-1px]" color={accent} />
            </p>
          </div>
        </div>
      </div>
      <figcaption className="mt-4 flex items-baseline justify-center gap-3 px-4 text-center">
        <span className="text-[10px] font-semibold uppercase tracking-[0.28em]" style={{ color: accent }}>
          Fig. 01
        </span>
        <span className="font-script text-[17px] italic text-ink-soft">{profile.edition}</span>
      </figcaption>
    </figure>
  )
}
