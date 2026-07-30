export type AssessmentOptionId =
  | 'new-player'
  | 'experienced-player'
  | 'welcome-bonus'
  | 'fast-payouts'
  | 'live-casino'
  | 'slots'
  | 'live-games'
  | 'sports-betting'
  | 'mobile'
  | 'desktop'

export interface AssessmentOption {
  id: AssessmentOptionId
  label: string
}

export interface AssessmentQuestion {
  id: string
  title: string
  options: AssessmentOption[]
}

export interface CasinoBonus {
  title: string
  terms: string
  ctaLabel: string
  ctaUrl: string
}

export interface Casino {
  id: string
  name: string
  description: string
  features: string[]
  bonus: CasinoBonus
  matchingAnswers: AssessmentOptionId[]
}

export interface AssessmentPayload {
  questions: AssessmentQuestion[]
  casinos: Casino[]
}
