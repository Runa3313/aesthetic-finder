import { useEffect, useState } from 'react'
import { Sparkle } from './Decor'

const LINES = ['Reading your answers…', 'Picking your colors…', 'Pinning your moodboard…', 'Adding the finishing touches…']

export function LoadingScreen() {
  const [line, setLine] = useState(0)

  useEffect(() => {
    const t = window.setInterval(() => setLine((l) => Math.min(l + 1, LINES.length - 1)), 650)
    return () => window.clearInterval(t)
  }, [])

  return (
    <main className="paper-grain flex min-h-screen flex-col items-center justify-center px-6 text-center" aria-live="polite" aria-busy="true">
      <div className="relative h-28 w-28">
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_7s_linear_infinite]" aria-hidden="true">
          <circle cx="50" cy="50" r="44" fill="none" stroke="#EABCCB" strokeWidth="1" strokeDasharray="2 6" />
        </svg>
        <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full" aria-hidden="true">
          <circle cx="50" cy="50" r="34" fill="none" stroke="#C9758F" strokeWidth="1.2" strokeLinecap="round" strokeDasharray="400" style={{ animation: 'draw 2.6s ease-out forwards' }} />
        </svg>
        <Sparkle className="animate-twinkle absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-rose-deep" size={26} />
        <Sparkle className="animate-twinkle absolute right-1 top-2 text-rose [animation-delay:0.6s]" size={10} />
        <Sparkle className="animate-twinkle absolute bottom-3 left-0 text-rose [animation-delay:1.2s]" size={8} />
      </div>
      <h1 className="mt-8 font-serif text-3xl text-ink sm:text-4xl">Curating your moodboard</h1>
      <p key={line} className="animate-fade mt-3 font-script text-xl italic text-ink-soft">
        {LINES[line]}
      </p>
    </main>
  )
}
