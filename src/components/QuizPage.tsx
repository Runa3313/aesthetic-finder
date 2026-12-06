import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { QUESTIONS } from '../data/questions'
import type { Answers } from '../lib/scoring'
import { ProgressIndicator } from './ProgressIndicator'
import { OptionCard } from './QuestionCard'
import { Sparkle } from './Decor'

interface QuizPageProps {
  answers: Answers
  onAnswer: (questionId: string, optionId: string) => void
  onComplete: () => void
  onExit: () => void
}

const ADVANCE_DELAY = 480

export function QuizPage({ answers, onAnswer, onComplete, onExit }: QuizPageProps) {
  const firstUnanswered = QUESTIONS.findIndex((q) => !answers[q.id])
  const [index, setIndex] = useState(firstUnanswered === -1 ? 0 : firstUnanswered)
  const [direction, setDirection] = useState<'next' | 'prev'>('next')
  const advancing = useRef(false)
  const timer = useRef<number | undefined>(undefined)
  const headingRef = useRef<HTMLHeadingElement>(null)

  const question = QUESTIONS[index]
  const selected = answers[question.id]
  const isLast = index === QUESTIONS.length - 1

  useEffect(() => () => window.clearTimeout(timer.current), [])

  // Move focus to the new question title for screen readers & keyboard users.
  useEffect(() => {
    headingRef.current?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [index])

  const goNext = () => {
    if (isLast) {
      onComplete()
      return
    }
    setDirection('next')
    setIndex((i) => Math.min(i + 1, QUESTIONS.length - 1))
  }

  const goBack = () => {
    window.clearTimeout(timer.current)
    advancing.current = false
    if (index === 0) {
      onExit()
      return
    }
    setDirection('prev')
    setIndex((i) => i - 1)
  }

  const select = (optionId: string) => {
    if (advancing.current) return
    onAnswer(question.id, optionId)
    advancing.current = true
    timer.current = window.setTimeout(() => {
      advancing.current = false
      goNext()
    }, ADVANCE_DELAY)
  }

  // Keyboard shortcuts: A–D or 1–4 to pick, ← to go back.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return
      const k = e.key.toLowerCase()
      const map: Record<string, number> = { a: 0, b: 1, c: 2, d: 3, '1': 0, '2': 1, '3': 2, '4': 3 }
      if (k in map) {
        const opt = question.options[map[k]]
        if (opt) select(opt.id)
      } else if (e.key === 'ArrowLeft') {
        goBack()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <main className="paper-grain min-h-screen">
      <div className="mx-auto flex max-w-5xl flex-col px-4 pb-16 pt-5 sm:px-6 md:pt-8">
        <header className="flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={goBack}
            className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/80 px-3.5 py-2 text-sm text-ink transition-colors hover:border-rose hover:bg-blush/40"
          >
            <ArrowLeft size={16} aria-hidden="true" />
            {index === 0 ? 'Home' : 'Back'}
          </button>
          <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-ink-soft">Aesthetic Finder</span>
          {selected && !isLast ? (
            <button
              type="button"
              onClick={goNext}
              className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white/80 px-3.5 py-2 text-sm text-ink transition-colors hover:border-rose hover:bg-blush/40"
            >
              Next
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          ) : selected && isLast ? (
            <button
              type="button"
              onClick={onComplete}
              className="inline-flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-2 text-sm text-paper transition-colors hover:bg-[#2f262b]"
            >
              See result
              <ArrowRight size={16} aria-hidden="true" />
            </button>
          ) : (
            <span className="w-[86px]" aria-hidden="true" />
          )}
        </header>

        <div className="mx-auto mt-7 w-full max-w-md">
          <ProgressIndicator current={index + 1} total={QUESTIONS.length} />
        </div>

        <section key={question.id} className={direction === 'next' ? 'slide-next' : 'slide-prev'} aria-labelledby={`${question.id}-title`}>
          <div className="mx-auto mt-9 max-w-2xl text-center md:mt-12">
            <p className="flex items-center justify-center gap-2 text-[11px] font-semibold uppercase tracking-[0.28em] text-rose-deep">
              <Sparkle size={9} /> Question {index + 1} <Sparkle size={9} />
            </p>
            <h1
              id={`${question.id}-title`}
              ref={headingRef}
              tabIndex={-1}
              className="mt-3 font-serif text-[2.1rem] leading-[1.1] text-ink outline-none sm:text-5xl"
            >
              {question.title}
            </h1>
            <p className="mt-3 font-script text-xl italic text-ink-soft">{question.subtitle}</p>
          </div>

          <div
            role="radiogroup"
            aria-labelledby={`${question.id}-title`}
            className={`mx-auto mt-8 grid grid-cols-2 gap-3 sm:gap-5 md:mt-10 ${question.style === 'photo' ? 'max-w-4xl md:grid-cols-4' : 'max-w-3xl'}`}
          >
            {question.options.map((option, i) => (
              <OptionCard
                key={option.id}
                option={option}
                style={question.style}
                index={i}
                selected={selected === option.id}
                onSelect={() => select(option.id)}
              />
            ))}
          </div>
          <p className="mt-8 hidden text-center text-xs text-ink-soft md:block">
            Tip: press <kbd className="rounded border border-line bg-white px-1.5 py-0.5 font-sans">A</kbd>–
            <kbd className="rounded border border-line bg-white px-1.5 py-0.5 font-sans">D</kbd> to choose,{' '}
            <kbd className="rounded border border-line bg-white px-1.5 py-0.5 font-sans">←</kbd> to go back
          </p>
        </section>
      </div>
    </main>
  )
}
