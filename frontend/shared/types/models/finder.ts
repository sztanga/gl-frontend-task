import type { AssessmentOptionId, Casino } from './assessment'

export type FinderStage = 'question' | 'recommendation'

export interface SelectedAnswers {
  [questionId: string]: AssessmentOptionId | undefined
}

export interface CasinoRecommendation {
  casino: Casino
  score: number
}
