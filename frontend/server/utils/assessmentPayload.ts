import type {
  AssessmentOption,
  AssessmentPayload,
  AssessmentQuestion,
  Casino,
} from '../../shared/types'

interface UnknownRecord {
  [key: string]: unknown
}

function isObject(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function isOption(value: unknown): value is AssessmentOption {
  return isObject(value)
    && typeof value.id === 'string'
    && typeof value.label === 'string'
}

function isQuestion(value: unknown): value is AssessmentQuestion {
  return isObject(value)
    && typeof value.id === 'string'
    && typeof value.title === 'string'
    && Array.isArray(value.options)
    && value.options.length > 0
    && value.options.every(isOption)
}

function isCasino(value: unknown): value is Casino {
  return isObject(value)
    && typeof value.id === 'string'
    && typeof value.name === 'string'
    && isObject(value.bonus)
    && Array.isArray(value.matchingAnswers)
    && value.matchingAnswers.every((answer: unknown) => typeof answer === 'string')
}

export function isAssessmentPayload(value: unknown): value is AssessmentPayload {
  return isObject(value)
    && Array.isArray(value.questions)
    && value.questions.length > 0
    && value.questions.every(isQuestion)
    && Array.isArray(value.casinos)
    && value.casinos.length > 0
    && value.casinos.every(isCasino)
}
