/**
 * Deterministic scoring engine — pure functions, no UI, no randomness.
 *
 * Rules
 *  1. Every answer gives +1 point to the aesthetic it is linked to.
 *  2. The aesthetic with the highest total wins.
 *  3. Tie-break (deterministic): among the tied aesthetics, the one picked
 *     most recently wins — the personality question (Q6) counts first,
 *     then Q5, Q4 … Q1. Later questions are more "about you", so they
 *     decide close calls.
 *  4. If still tied (impossible with a full set of answers, but kept for
 *     safety with partial answers), fall back to AESTHETIC_ORDER.
 */
import { AESTHETIC_ORDER, type AestheticId } from '../data/aesthetics'
import type { Question } from '../data/questions'

/** questionId → optionId */
export type Answers = Record<string, string>

export type Scores = Record<AestheticId, number>

export interface ScoreResult {
  winner: AestheticId
  scores: Scores
  /** Aesthetics sorted from strongest to weakest, ties broken the same way as the winner. */
  ranking: AestheticId[]
  /** Share of answers for each aesthetic, 0–100, rounded to sum to 100. */
  percentages: Scores
  /** Strongest non-winning aesthetic that received at least one point. */
  secondary: AestheticId | null
  tieBroken: boolean
}

export function emptyScores(): Scores {
  return { coquette: 0, cleanGirl: 0, oldMoney: 0, softGirl: 0 }
}

/** Resolve each answered question to the aesthetic of the chosen option, in question order. */
export function resolvePicks(questions: Question[], answers: Answers): { questionIndex: number; aesthetic: AestheticId }[] {
  const picks: { questionIndex: number; aesthetic: AestheticId }[] = []
  questions.forEach((q, questionIndex) => {
    const optionId = answers[q.id]
    if (!optionId) return
    const option = q.options.find((o) => o.id === optionId)
    if (!option) throw new Error(`Unknown option "${optionId}" for question "${q.id}"`)
    picks.push({ questionIndex, aesthetic: option.aesthetic })
  })
  return picks
}

export function calculateScores(questions: Question[], answers: Answers): Scores {
  const scores = emptyScores()
  for (const pick of resolvePicks(questions, answers)) scores[pick.aesthetic] += 1
  return scores
}

/** Index of the latest question where this aesthetic was picked (-1 if never). */
function lastPickedAt(picks: { questionIndex: number; aesthetic: AestheticId }[], id: AestheticId): number {
  let last = -1
  for (const p of picks) if (p.aesthetic === id && p.questionIndex > last) last = p.questionIndex
  return last
}

export function rankAesthetics(scores: Scores, picks: { questionIndex: number; aesthetic: AestheticId }[]): AestheticId[] {
  return [...AESTHETIC_ORDER].sort((a, b) => {
    if (scores[b] !== scores[a]) return scores[b] - scores[a]
    const recency = lastPickedAt(picks, b) - lastPickedAt(picks, a)
    if (recency !== 0) return recency
    return AESTHETIC_ORDER.indexOf(a) - AESTHETIC_ORDER.indexOf(b)
  })
}

/** Largest-remainder rounding so the percentages always add up to exactly 100. */
export function toPercentages(scores: Scores): Scores {
  const total = AESTHETIC_ORDER.reduce((sum, id) => sum + scores[id], 0)
  const result = emptyScores()
  if (total === 0) return result
  const raw = AESTHETIC_ORDER.map((id) => ({ id, exact: (scores[id] / total) * 100 }))
  let assigned = 0
  for (const r of raw) {
    result[r.id] = Math.floor(r.exact)
    assigned += result[r.id]
  }
  const byRemainder = [...raw].sort((a, b) => b.exact - Math.floor(b.exact) - (a.exact - Math.floor(a.exact)))
  for (let i = 0; i < 100 - assigned; i++) result[byRemainder[i % byRemainder.length].id] += 1
  return result
}

export function scoreQuiz(questions: Question[], answers: Answers): ScoreResult {
  const picks = resolvePicks(questions, answers)
  const scores = calculateScores(questions, answers)
  const ranking = rankAesthetics(scores, picks)
  const winner = ranking[0]
  const topScore = scores[winner]
  const tieBroken = AESTHETIC_ORDER.filter((id) => scores[id] === topScore).length > 1
  const secondary = ranking.slice(1).find((id) => scores[id] > 0) ?? null
  return { winner, scores, ranking, percentages: toPercentages(scores), secondary, tieBroken }
}
