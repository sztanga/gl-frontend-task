export interface AssessmentOption {
  id: string
  label: string
}

export interface AssessmentQuestion {
  id: string
  title: string
  options: AssessmentOption[]
}

export interface CasinoBonus {
  title: string
  terms?: string
  ctaLabel?: string
  ctaUrl?: string
}

export interface Casino {
  id: string
  name: string
  description?: string
  features?: string[]
  bonus: CasinoBonus
  matchingAnswers: string[]
}

export interface AssessmentPayload {
  questions: AssessmentQuestion[]
  casinos: Casino[]
}

export type RankedCasino = Casino & {
  matchScore: number
}

export type QuizAnswers = Record<string, string>

export type QuizPhase = 'loading' | 'error' | 'empty' | 'quiz' | 'results'

export interface QuizProgress {
  current: number
  total: number
  ratio: number
}
