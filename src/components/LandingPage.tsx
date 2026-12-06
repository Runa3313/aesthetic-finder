import { ArrowRight } from 'lucide-react'
import { photoAlt, type PhotoKey } from '../data/images'
import { AESTHETICS, type AestheticId } from '../data/aesthetics'
import { SmartImage } from './SmartImage'
import { Bow, HeartLine, Sparkle } from './Decor'

interface LandingPageProps {
  onStart: () => void
  sharedFrom: AestheticId | null
}

type Tile =
  | { kind: 'photo'; key: PhotoKey; cls: string; tape?: string; polaroid?: string; tilt?: string }
  | { kind: 'note'; cls: string; text: string; tone: 'cream' | 'lavender' | 'blush' }

// Hand-placed collage: spans tuned for a 3-col mobile grid and a 6-col desktop grid.
const TILES: Tile[] = [
  { kind: 'photo', key: 'land-ribbon-headpiece', cls: 'col-span-2 row-span-3 md:col-span-2 md:row-span-4', tape: 'left-6 -top-2 -rotate-6' },
  { kind: 'photo', key: 'land-perfume-flowers', cls: 'col-span-1 row-span-2 md:col-span-1 md:row-span-3' },
  { kind: 'photo', key: 'land-iced-matcha', cls: 'col-span-1 row-span-2 md:col-span-1 md:row-span-2', tilt: 'md:rotate-2' },
  { kind: 'photo', key: 'land-blossom-outfit', cls: 'col-span-1 row-span-3 md:col-span-2 md:row-span-5', tape: 'right-4 -top-2 rotate-6' },
  { kind: 'note', cls: 'col-span-2 row-span-1 md:col-span-1 md:row-span-2', text: 'pink ribbons & slow mornings', tone: 'cream' },
  { kind: 'photo', key: 'land-rose-market', cls: 'col-span-1 row-span-2 md:col-span-1 md:row-span-3' },
  { kind: 'photo', key: 'land-gold-necklace', cls: 'col-span-1 row-span-2 md:col-span-1 md:row-span-2', polaroid: 'gold, always ♡' },
  { kind: 'photo', key: 'land-ballet-shoes', cls: 'col-span-1 row-span-2 md:col-span-1 md:row-span-3', tilt: '-rotate-1' },
  { kind: 'photo', key: 'land-paris-corner', cls: 'col-span-2 row-span-2 md:col-span-2 md:row-span-3', tape: 'left-1/2 -translate-x-1/2 -top-2 rotate-2' },
  { kind: 'photo', key: 'land-window-seat-book', cls: 'col-span-1 row-span-2 md:col-span-1 md:row-span-3' },
  { kind: 'note', cls: 'col-span-1 row-span-1 md:col-span-1 md:row-span-1', text: 'little luxuries', tone: 'lavender' },
  { kind: 'photo', key: 'land-blush-powder', cls: 'col-span-2 row-span-2 md:col-span-1 md:row-span-2' },
  { kind: 'photo', key: 'land-satin-bow', cls: 'col-span-1 row-span-2 md:col-span-1 md:row-span-2', tilt: 'md:-rotate-2' },
]

const toneClass = {
  cream: 'bg-cream text-ink',
  lavender: 'bg-lavender text-ink',
  blush: 'bg-blush text-ink',
}

export function LandingPage({ onStart, sharedFrom }: LandingPageProps) {
  const friend = sharedFrom ? AESTHETICS[sharedFrom] : null

  return (
    <main className="paper-grain relative min-h-screen overflow-hidden">
      {/* floating decorations */}
      <Sparkle className="animate-twinkle absolute left-[8%] top-24 text-rose" size={18} />
      <Sparkle className="animate-twinkle absolute right-[10%] top-40 text-rose-deep/60 [animation-delay:0.8s]" size={12} />
      <HeartLine className="animate-float absolute right-[16%] top-16 hidden text-rose md:block" size={22} />
      <Bow className="animate-float absolute left-[12%] top-[290px] hidden text-rose-deep/50 md:block [--r:-12deg]" size={36} />

      <section className="relative mx-auto flex max-w-3xl flex-col items-center px-6 pb-10 pt-14 text-center md:pt-20">
        <p className="animate-rise text-[11px] font-semibold uppercase tracking-[0.32em] text-ink-soft">
          Her Tech Era presents
        </p>

        <h1 className="animate-rise mt-5 font-serif text-[3.2rem] leading-[1.02] tracking-tight text-ink [animation-delay:80ms] sm:text-7xl md:text-[5.5rem]">
          Find your <em className="font-script font-medium italic text-rose-deep">vibe</em>
          <span className="ml-2 inline-block align-top text-[0.55em]" aria-hidden="true">✨</span>
        </h1>

        <p className="animate-rise mt-5 max-w-md text-[17px] leading-relaxed text-ink-soft [animation-delay:160ms]">
          Your style, your energy, your aesthetic. Let's find the little world that feels like <span className="font-semibold text-ink">YOU</span>.
        </p>

        {friend && (
          <p className="animate-rise mt-6 rounded-full border border-line bg-white/70 px-4 py-2 text-sm text-ink-soft [animation-delay:200ms]">
            Your friend got <span className="font-semibold text-ink">{friend.title} {friend.emoji}</span> — what's your vibe?
          </p>
        )}

        <button
          type="button"
          onClick={onStart}
          className="animate-rise group mt-8 inline-flex items-center gap-3 rounded-full bg-ink px-8 py-4 text-[15px] font-medium tracking-wide text-paper shadow-lift transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#2f262b] [animation-delay:240ms]"
        >
          Discover my aesthetic
          <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1" aria-hidden="true" />
        </button>
        <p className="animate-rise mt-4 text-xs tracking-wide text-ink-soft [animation-delay:300ms]">6 little questions · about 1 minute · free</p>
      </section>

      {/* Moodboard collage */}
      <section aria-label="Aesthetic moodboard preview" className="relative mx-auto max-w-6xl px-4 pb-6 md:px-8">
        <div className="grid grid-flow-dense auto-rows-[64px] grid-cols-3 gap-2.5 sm:auto-rows-[84px] md:auto-rows-[70px] md:grid-cols-6 md:gap-3.5">
          {TILES.map((tile, i) =>
            tile.kind === 'note' ? (
              <div
                key={i}
                className={`animate-rise flex items-center justify-center rounded-2xl border border-white/70 p-3 text-center shadow-soft ${toneClass[tile.tone]} ${tile.cls}`}
                style={{ animationDelay: `${350 + i * 60}ms` }}
              >
                <span className="font-script text-lg italic leading-tight md:text-xl">{tile.text}</span>
              </div>
            ) : (
              <figure
                key={tile.key}
                className={`animate-rise relative m-0 ${tile.cls} ${tile.tilt ?? ''}`}
                style={{ animationDelay: `${350 + i * 60}ms` }}
              >
                {tile.tape && <span className={`tape ${tile.tape}`} aria-hidden="true" />}
                <div
                  className={`group h-full overflow-hidden rounded-2xl shadow-soft transition-transform duration-500 hover:-translate-y-1 hover:shadow-lift ${
                    tile.polaroid ? 'flex flex-col bg-white p-1.5 pb-0' : ''
                  }`}
                >
                  <SmartImage
                    photo={tile.key}
                    alt={photoAlt(tile.key)}
                    size={{ w: 420, h: 520 }}
                    eager={i < 6}
                    className={tile.polaroid ? 'min-h-0 flex-1 rounded-xl' : 'h-full'}
                    imgClassName="transition-transform duration-700 group-hover:scale-[1.04]"
                  />
                  {tile.polaroid && (
                    <figcaption className="py-1 text-center font-script text-sm italic text-ink-soft">{tile.polaroid}</figcaption>
                  )}
                </div>
              </figure>
            ),
          )}
        </div>

        <p className="mt-6 text-center font-script text-xl italic text-ink-soft">Your aesthetic is waiting to be discovered.</p>
      </section>
    </main>
  )
}
