/**
 * Recommendation layer.
 *
 * The MVP ships with a deterministic, fully local provider — no network
 * calls, no API keys, no accounts. The quiz is NOT presented as "AI".
 *
 * To add an LLM later:
 *  1. Create a server-side endpoint (e.g. a Cloudflare Pages Function at
 *     /functions/api/aesthetic.ts) that holds the API key as an encrypted
 *     environment variable and calls the model.
 *  2. Implement `RecommendationProvider` below with a `fetch('/api/aesthetic')`
 *     call that sends the answers + deterministic result, and merges the
 *     model's personalized copy into the returned profile.
 *  3. Keep `deterministicProvider` as the fallback if the request fails.
 * Never put an API key in this frontend code.
 */
import { AESTHETICS, type AestheticProfile } from '../data/aesthetics'
import { QUESTIONS } from '../data/questions'
import { scoreQuiz, type Answers, type ScoreResult } from './scoring'

export interface AestheticResult {
  profile: AestheticProfile
  secondaryProfile: AestheticProfile | null
  score: ScoreResult
  /** Personality paragraph built from the answers. */
  personality: string
  /** Short line about the blend, e.g. "83% Coquette with a touch of Soft Girl". */
  blendLine: string
  source: 'deterministic' | 'llm'
}

export interface RecommendationProvider {
  getResult(answers: Answers): Promise<AestheticResult>
}

export function buildResult(answers: Answers): AestheticResult {
  const score = scoreQuiz(QUESTIONS, answers)
  const profile = AESTHETICS[score.winner]
  const secondaryProfile = score.secondary ? AESTHETICS[score.secondary] : null
  const pct = score.percentages[score.winner]

  const blendLine = secondaryProfile
    ? `${pct}% ${profile.name} with ${secondaryProfile.sprinkle}`
    : `100% ${profile.name} — you know exactly who you are`

  let personality = profile.personality.core
  if (secondaryProfile) {
    const secondaryTraits = secondaryProfile.personality.traits.slice(0, 2).map((t) => t.toLowerCase())
    personality += ` There is also a ${secondaryProfile.name.toLowerCase()} side to you — a little ${secondaryTraits.join(' and ')} — which keeps your style from ever feeling one-note.`
  } else {
    personality += ' Every single answer pointed the same way, so your aesthetic is beautifully consistent.'
  }

  return { profile, secondaryProfile, score, personality, blendLine, source: 'deterministic' }
}

export const deterministicProvider: RecommendationProvider = {
  async getResult(answers) {
    return buildResult(answers)
  },
}
