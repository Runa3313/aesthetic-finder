import { describe, expect, it } from 'vitest'
import { QUESTIONS } from '../data/questions'
import { AESTHETIC_ORDER, AESTHETICS, type AestheticId } from '../data/aesthetics'
import { scoreQuiz, toPercentages, type Answers } from './scoring'
import { buildResult } from './recommendation'

/** Build answers by aesthetic id per question. */
function answersFor(picks: AestheticId[]): Answers {
  const answers: Answers = {}
  picks.forEach((id, i) => {
    const q = QUESTIONS[i]
    answers[q.id] = q.options.find((o) => o.aesthetic === id)!.id
  })
  return answers
}

describe('quiz data', () => {
  it('has 6 questions with 4 options, one per aesthetic', () => {
    expect(QUESTIONS).toHaveLength(6)
    for (const q of QUESTIONS) {
      expect(q.options).toHaveLength(4)
      expect(new Set(q.options.map((o) => o.aesthetic)).size).toBe(4)
    }
  })

  it('every profile has the full set of content', () => {
    for (const id of AESTHETIC_ORDER) {
      const p = AESTHETICS[id]
      expect(p.palette).toHaveLength(5)
      expect(p.moodboard.length).toBeGreaterThanOrEqual(8)
      expect(p.outfits).toHaveLength(3)
      expect(p.beauty).toHaveLength(3)
      expect(p.essentials).toHaveLength(4)
      expect(p.lifestyle).toHaveLength(3)
    }
  })
})

describe('scoring', () => {
  it.each(AESTHETIC_ORDER)('all answers for %s → %s', (id) => {
    const r = scoreQuiz(QUESTIONS, answersFor(Array(6).fill(id)))
    expect(r.winner).toBe(id)
    expect(r.scores[id]).toBe(6)
    expect(r.secondary).toBeNull()
    expect(r.percentages[id]).toBe(100)
  })

  it('majority wins', () => {
    const r = scoreQuiz(QUESTIONS, answersFor(['oldMoney', 'oldMoney', 'oldMoney', 'softGirl', 'softGirl', 'coquette']))
    expect(r.winner).toBe('oldMoney')
    expect(r.secondary).toBe('softGirl')
  })

  it('tie is broken by the most recent pick (personality question)', () => {
    // 3 vs 3 — cleanGirl picked last on Q6
    const r = scoreQuiz(QUESTIONS, answersFor(['coquette', 'cleanGirl', 'coquette', 'cleanGirl', 'coquette', 'cleanGirl']))
    expect(r.winner).toBe('cleanGirl')
    expect(r.tieBroken).toBe(true)
    // Mirror image → coquette
    const r2 = scoreQuiz(QUESTIONS, answersFor(['cleanGirl', 'coquette', 'cleanGirl', 'coquette', 'cleanGirl', 'coquette']))
    expect(r2.winner).toBe('coquette')
  })

  it('2-2-1-1 tie goes to whichever tied aesthetic was picked later', () => {
    const r = scoreQuiz(QUESTIONS, answersFor(['softGirl', 'oldMoney', 'softGirl', 'oldMoney', 'cleanGirl', 'coquette']))
    // softGirl last at Q3 (index 2), oldMoney last at Q4 (index 3)
    expect(r.winner).toBe('oldMoney')
    expect(r.ranking.slice(0, 2)).toEqual(['oldMoney', 'softGirl'])
  })

  it('is deterministic', () => {
    const a = answersFor(['softGirl', 'coquette', 'softGirl', 'cleanGirl', 'coquette', 'oldMoney'])
    const first = JSON.stringify(scoreQuiz(QUESTIONS, a))
    for (let i = 0; i < 20; i++) expect(JSON.stringify(scoreQuiz(QUESTIONS, a))).toBe(first)
  })

  it('percentages sum to 100', () => {
    expect(Object.values(toPercentages({ coquette: 1, cleanGirl: 1, oldMoney: 1, softGirl: 3 })).reduce((a, b) => a + b)).toBe(100)
    expect(toPercentages({ coquette: 2, cleanGirl: 2, oldMoney: 1, softGirl: 1 }).coquette).toBe(33)
  })

  it('every combination of answers produces a valid, reachable result', () => {
    const seen = new Set<AestheticId>()
    const total = 4 ** 6
    for (let n = 0; n < total; n++) {
      const picks: AestheticId[] = []
      let x = n
      for (let i = 0; i < 6; i++) {
        picks.push(AESTHETIC_ORDER[x % 4])
        x = Math.floor(x / 4)
      }
      const r = scoreQuiz(QUESTIONS, answersFor(picks))
      const max = Math.max(...Object.values(r.scores))
      expect(r.scores[r.winner]).toBe(max)
      seen.add(r.winner)
    }
    expect(seen.size).toBe(4)
  })

  it('rejects unknown option ids', () => {
    expect(() => scoreQuiz(QUESTIONS, { q1: 'nope' })).toThrow()
  })
})

describe('buildResult', () => {
  it('writes a blend line with the secondary aesthetic', () => {
    const r = buildResult(answersFor(['coquette', 'coquette', 'coquette', 'coquette', 'softGirl', 'coquette']))
    expect(r.profile.id).toBe('coquette')
    expect(r.blendLine).toBe('83% Coquette with a sprinkle of pastel sweetness')
    expect(r.personality).toContain('soft girl')
  })
})
