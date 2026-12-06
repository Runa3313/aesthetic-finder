import { useCallback, useEffect, useRef, useState } from 'react'
import { AESTHETIC_ORDER, AESTHETICS, type AestheticId } from './data/aesthetics'
import { QUESTIONS } from './data/questions'
import { photoUrl } from './data/images'
import type { Answers } from './lib/scoring'
import { deterministicProvider, type AestheticResult } from './lib/recommendation'
import { LandingPage } from './components/LandingPage'
import { QuizPage } from './components/QuizPage'
import { LoadingScreen } from './components/LoadingScreen'
import { ResultsPage } from './components/ResultsPage'
import { Footer } from './components/Footer'
import { Toast } from './components/Toast'

type Stage = 'landing' | 'quiz' | 'loading' | 'result'

const STORAGE_KEY = 'aesthetic-finder:answers'
const MIN_LOADING_MS = 2200

function isAestheticId(v: string | null): v is AestheticId {
  return !!v && (AESTHETIC_ORDER as string[]).includes(v)
}

function readStoredAnswers(): Answers {
  try {
    const raw = sessionStorage.getItem(STORAGE_KEY)
    return raw ? (JSON.parse(raw) as Answers) : {}
  } catch {
    return {}
  }
}

function storeAnswers(answers: Answers) {
  try {
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(answers))
  } catch {
    /* private mode — fine */
  }
}

/** All-one-aesthetic answers, used by ?preview=<id> for design review. */
function previewAnswers(id: AestheticId): Answers {
  return Object.fromEntries(QUESTIONS.map((q) => [q.id, q.options.find((o) => o.aesthetic === id)!.id]))
}

function preloadImages(id: AestheticId): Promise<void> {
  const profile = AESTHETICS[id]
  const urls = profile.moodboard.slice(0, 4).map((t) => photoUrl(t.image, { w: 900, h: 900 }))
  return Promise.all(
    urls.map(
      (src) =>
        new Promise<void>((resolve) => {
          const img = new Image()
          img.crossOrigin = 'anonymous'
          img.onload = img.onerror = () => resolve()
          img.src = src
        }),
    ),
  ).then(() => undefined)
}

export default function App() {
  const params = new URLSearchParams(window.location.search)
  const preview = params.get('preview')
  const from = params.get('from')

  const [stage, setStage] = useState<Stage>('landing')
  const [answers, setAnswers] = useState<Answers>(() => (isAestheticId(preview) ? previewAnswers(preview) : readStoredAnswers()))
  const [result, setResult] = useState<AestheticResult | null>(null)
  const [toast, setToast] = useState<string | null>(null)
  const answersRef = useRef(answers)
  answersRef.current = answers
  const toastTimer = useRef<number | undefined>(undefined)

  const showToast = useCallback((message: string) => {
    window.clearTimeout(toastTimer.current)
    setToast(message)
    toastTimer.current = window.setTimeout(() => setToast(null), 2600)
  }, [])

  const isComplete = (a: Answers) => QUESTIONS.every((q) => a[q.id])

  const reveal = useCallback(async (a: Answers, withLoading: boolean) => {
    const r = await deterministicProvider.getResult(a)
    if (withLoading) {
      setStage('loading')
      await Promise.all([new Promise((res) => setTimeout(res, MIN_LOADING_MS)), Promise.race([preloadImages(r.profile.id), new Promise((res) => setTimeout(res, 4000))])])
    }
    setResult(r)
    setStage('result')
  }, [])

  // Restore a finished quiz after refresh, or open a preview result.
  useEffect(() => {
    if (isAestheticId(preview) || (isComplete(answersRef.current) && !from)) {
      void reveal(answersRef.current, false)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (!isAestheticId(preview)) storeAnswers(answers)
  }, [answers, preview])

  const start = () => {
    setStage('quiz')
    window.scrollTo({ top: 0 })
  }

  const restart = () => {
    setAnswers({})
    setResult(null)
    if (preview || from) window.history.replaceState(null, '', window.location.pathname)
    setStage('quiz')
    window.scrollTo({ top: 0 })
  }

  return (
    <>
      {stage === 'landing' && (
        <>
          <LandingPage onStart={start} sharedFrom={isAestheticId(from) ? from : null} />
          <Footer />
        </>
      )}
      {stage === 'quiz' && (
        <QuizPage
          answers={answers}
          onAnswer={(qid, oid) => setAnswers((prev) => ({ ...prev, [qid]: oid }))}
          onComplete={() => {
            if (isComplete(answersRef.current)) void reveal(answersRef.current, true)
          }}
          onExit={() => setStage('landing')}
        />
      )}
      {stage === 'loading' && <LoadingScreen />}
      {stage === 'result' && result && <ResultsPage result={result} onRestart={restart} onToast={showToast} />}
      <Toast message={toast} />
    </>
  )
}
