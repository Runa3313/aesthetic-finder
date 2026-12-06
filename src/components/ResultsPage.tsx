import { useEffect, useRef } from 'react'
import { RotateCcw } from 'lucide-react'
import { AESTHETICS } from '../data/aesthetics'
import type { AestheticResult } from '../lib/recommendation'
import { Moodboard } from './Moodboard'
import { ColorPalette } from './ColorPalette'
import { StyleGuide } from './StyleGuide'
import { ShareButtons } from './ShareButton'
import { ExportCard } from './ExportCard'
import { Bow, Flourish, HeartLine, Sparkle } from './Decor'
import { Footer } from './Footer'

interface ResultsPageProps {
  result: AestheticResult
  onRestart: () => void
  onToast: (message: string) => void
}

function Heading({ kicker, title, accent }: { kicker: string; title: string; accent: string }) {
  return (
    <div className="mb-8 text-center sm:mb-10">
      <p className="text-[11px] font-semibold uppercase tracking-[0.3em]" style={{ color: accent }}>
        {kicker}
      </p>
      <h2 className="mt-2 font-serif text-[2rem] leading-tight text-ink sm:text-[2.6rem]">{title}</h2>
    </div>
  )
}

export function ResultsPage({ result, onRestart, onToast }: ResultsPageProps) {
  const { profile, score, blendLine, personality } = result
  const { accent, accentSoft, paper } = profile.theme
  const exportRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    window.scrollTo({ top: 0 })
    document.title = `${profile.title} ${profile.emoji} · Aesthetic Finder`
    return () => {
      document.title = 'Aesthetic Finder · Find your vibe ✨'
    }
  }, [profile])

  return (
    <main className="min-h-screen" style={{ background: paper }}>
      <div className="paper-grain">
        <header className="mx-auto flex max-w-6xl items-center justify-between px-4 pt-5 sm:px-6">
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-ink-soft">Her Tech Era · Aesthetic Finder</span>
          <button
            type="button"
            onClick={onRestart}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/80 px-3.5 py-2 text-sm text-ink transition-colors hover:border-rose hover:bg-blush/40"
          >
            <RotateCcw size={15} aria-hidden="true" />
            Retake
          </button>
        </header>

        {/* Reveal */}
        <section className="relative mx-auto max-w-3xl px-6 pb-14 pt-12 text-center sm:pt-16">
          <Sparkle className="animate-twinkle absolute left-[6%] top-14" size={16} color={accent} />
          <Sparkle className="animate-twinkle absolute right-[8%] top-24 [animation-delay:0.9s]" size={11} color={accent} />
          <HeartLine className="animate-float absolute bottom-16 right-[4%] hidden sm:block" size={22} color={accent} />
          <Bow className="animate-float absolute bottom-20 left-[3%] hidden sm:block [--r:-10deg]" size={34} color={accent} />

          <p className="animate-rise text-[11px] font-semibold uppercase tracking-[0.34em] text-ink-soft">Your aesthetic is…</p>
          <h1 className="animate-rise mt-4 font-serif text-[2.9rem] uppercase leading-[0.98] tracking-[0.02em] text-ink [animation-delay:150ms] sm:text-7xl md:text-[5.2rem]">
            {profile.title} <span className="inline-block normal-case">{profile.emoji}</span>
          </h1>
          <p className="animate-rise mt-4 font-script text-2xl italic [animation-delay:250ms]" style={{ color: accent }}>
            {profile.tagline}
          </p>
          <p className="animate-rise mx-auto mt-6 max-w-xl text-[17px] leading-relaxed text-ink-soft [animation-delay:350ms]">{profile.description}</p>

          <p
            className="animate-rise mx-auto mt-6 inline-flex items-center gap-2 rounded-full border bg-white/70 px-4 py-2 text-sm text-ink [animation-delay:420ms]"
            style={{ borderColor: `${accent}55` }}
          >
            <Sparkle size={10} color={accent} />
            {blendLine}
          </p>

          <div className="animate-rise mt-8 [animation-delay:500ms]">
            <ShareButtons profile={profile} exportRef={exportRef} onToast={onToast} compact />
          </div>
        </section>
      </div>

      {/* Moodboard */}
      <section className="mx-auto max-w-6xl px-3 pb-20 sm:px-6" aria-labelledby="moodboard-title">
        <div id="moodboard-title">
          <Heading kicker="Made just for you" title="Your Moodboard" accent={accent} />
        </div>
        <Moodboard profile={profile} />
      </section>

      {/* Palette */}
      <section className="bg-white/60 py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <Heading kicker="Tap a color to copy it" title="Your Color Palette" accent={accent} />
          <ColorPalette profile={profile} />
        </div>
      </section>

      {/* Style guide */}
      <section className="mx-auto max-w-5xl px-5 py-20 sm:px-6">
        <Heading kicker="Your style guide" title="How to live your aesthetic" accent={accent} />
        <StyleGuide profile={profile} />
      </section>

      {/* Personality */}
      <section className="px-4 pb-20 sm:px-6">
        <div className="relative mx-auto max-w-3xl overflow-hidden rounded-[28px] px-6 py-12 text-center sm:px-14" style={{ background: accentSoft }}>
          <Sparkle className="absolute left-6 top-6" size={14} color={accent} />
          <Sparkle className="absolute bottom-6 right-6" size={14} color={accent} />
          <p className="text-[11px] font-semibold uppercase tracking-[0.3em]" style={{ color: profile.theme.ink }}>
            Your personality
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-2">
            {profile.personality.traits.map((t) => (
              <span key={t} className="rounded-full bg-white/80 px-3.5 py-1 font-script text-lg italic text-ink">
                {t}
              </span>
            ))}
          </div>
          <p className="mx-auto mt-6 max-w-xl font-serif text-lg leading-relaxed text-ink sm:text-xl">“{personality}”</p>

          <div className="mx-auto mt-9 max-w-md space-y-2.5 text-left">
            <p className="mb-3 text-center text-xs uppercase tracking-[0.2em] text-ink-soft">Your aesthetic mix</p>
            {score.ranking.map((id) => {
              const p = AESTHETICS[id]
              const pct = score.percentages[id]
              return (
                <div key={id} className="flex items-center gap-3 text-sm">
                  <span className="w-28 shrink-0 text-ink">
                    {p.name} <span aria-hidden="true">{p.emoji}</span>
                  </span>
                  <span className="h-2 flex-1 overflow-hidden rounded-full bg-white/80">
                    <span className="block h-full rounded-full transition-all duration-1000" style={{ width: `${pct}%`, background: p.theme.accent }} />
                  </span>
                  <span className="w-10 text-right tabular-nums text-ink-soft">{pct}%</span>
                </div>
              )
            })}
          </div>
          <p className="mt-6 text-xs text-ink-soft">Just for fun — based on your quiz answers, not a psychological assessment.</p>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="px-6 pb-12 text-center">
        <Flourish />
        <h2 className="mt-6 font-serif text-3xl text-ink sm:text-4xl">Keep your moodboard ♡</h2>
        <p className="mx-auto mt-3 max-w-md text-ink-soft">Save it as an image for your camera roll or stories, then send the quiz to your friends to compare vibes.</p>
        <div className="mt-7">
          <ShareButtons profile={profile} exportRef={exportRef} onToast={onToast} compact />
        </div>
        <button type="button" onClick={onRestart} className="mt-6 inline-flex items-center gap-1.5 text-sm text-ink-soft underline decoration-rose underline-offset-4 hover:text-ink">
          <RotateCcw size={14} aria-hidden="true" /> Take the quiz again
        </button>
      </section>

      <Footer />

      {/* Off-screen export card (captured to PNG) */}
      <div aria-hidden="true" style={{ position: 'fixed', left: -10000, top: 0, pointerEvents: 'none' }}>
        <ExportCard ref={exportRef} profile={profile} blendLine={blendLine} />
      </div>
    </main>
  )
}
