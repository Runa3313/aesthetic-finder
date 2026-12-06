import { forwardRef } from 'react'
import type { AestheticProfile } from '../data/aesthetics'
import { SmartImage } from './SmartImage'
import { Bow, Sparkle } from './Decor'

/**
 * The 1080×1350 (4:5, Instagram-friendly) card that gets exported as PNG.
 * Rendered at 540×675 CSS px and captured at pixelRatio 2.
 * It lives off-screen inside a wrapper; this node itself has no positioning
 * so the captured clone renders in place.
 */
// row-start / col-start / row-end / col-end on a 6×4 grid — closes with no gaps
const EXPORT_LAYOUT = [
  { area: '1 / 1 / 5 / 3', size: { w: 520, h: 560 } },
  { area: '1 / 3 / 4 / 4', size: { w: 260, h: 400 } },
  { area: '1 / 4 / 3 / 5', size: { w: 260, h: 260 } },
  { area: '3 / 4 / 7 / 5', size: { w: 260, h: 520 } },
  { area: '4 / 3 / 7 / 4', size: { w: 260, h: 400 } },
  { area: '5 / 1 / 7 / 2', size: { w: 260, h: 260 } },
  { area: '5 / 2 / 7 / 3', size: { w: 260, h: 260 } },
]

export const ExportCard = forwardRef<HTMLDivElement, { profile: AestheticProfile; blendLine: string }>(function ExportCard({ profile, blendLine }, ref) {
  const tiles = profile.moodboard.slice(0, 7)
  const { accent, paper, ink } = profile.theme

  return (
    <div ref={ref} style={{ width: 540, height: 675, background: paper, color: ink }} className="relative flex flex-col overflow-hidden px-7 pb-5 pt-7 font-sans">
      <Sparkle className="absolute right-8 top-8" size={14} color={accent} />
      <Sparkle className="absolute right-14 top-16" size={8} color={accent} />
      <Bow className="absolute left-7 top-7" size={26} color={accent} />

      <div className="text-center">
        <p className="text-[9px] font-semibold uppercase tracking-[0.34em] text-ink-soft">Your aesthetic is…</p>
        <h2 className="mt-1.5 font-serif text-[40px] leading-none" style={{ color: ink }}>
          {profile.title} <span className="text-[30px]">{profile.emoji}</span>
        </h2>
        <p className="mt-2 font-script text-[17px] italic text-ink-soft">{blendLine}</p>
      </div>

      <div className="mt-4 grid min-h-0 flex-1 gap-2" style={{ gridTemplateColumns: 'repeat(4, minmax(0, 1fr))', gridTemplateRows: 'repeat(6, minmax(0, 1fr))' }}>
        {EXPORT_LAYOUT.map((cell, i) => (
          <div key={tiles[i].image} className="min-h-0 overflow-hidden rounded-[14px]" style={{ gridArea: cell.area }}>
            <SmartImage single eager photo={tiles[i].image} alt={tiles[i].caption} size={cell.size} className="h-full" />
          </div>
        ))}
      </div>

      <div className="mt-4 flex gap-1.5">
        {profile.palette.map((c) => (
          <div key={c.hex} className="flex-1">
            <div className="h-9 rounded-lg" style={{ background: c.hex, boxShadow: 'inset 0 0 0 1px rgb(64 52 58 / 0.08)' }} />
            <p className="mt-1 text-center font-mono text-[8.5px] tracking-wide text-ink-soft">{c.hex}</p>
          </div>
        ))}
      </div>

      <div className="mt-3 flex items-center justify-between border-t pt-2.5 text-[9px] uppercase tracking-[0.26em]" style={{ borderColor: `${accent}40` }}>
        <span className="font-semibold" style={{ color: ink }}>Her Tech Era</span>
        <span className="font-script text-[13px] normal-case italic tracking-normal text-ink-soft">find your vibe ✨</span>
        <span className="text-ink-soft">Aesthetic Finder</span>
      </div>
    </div>
  )
})
