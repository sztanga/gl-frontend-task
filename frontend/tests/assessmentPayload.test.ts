import { describe, expect, it } from 'vitest'
import { isAssessmentPayload } from '../server/utils/assessmentPayload'
import type { AssessmentPayload } from '../app/types/assessment'

const validPayload: AssessmentPayload = {
  questions: [
    {
      id: 'experience',
      title: 'How much experience do you have?',
      options: [
        {
          id: 'new-player',
          label: 'I am new',
        },
      ],
    },
  ],
  casinos: [
    {
      id: 'north-star',
      name: 'North Star Casino',
      bonus: {
        title: 'Welcome bonus',
      },
      matchingAnswers: ['new-player'],
    },
  ],
}

describe('isAssessmentPayload', () => {
  it('accepts the expected API contract', () => {
    expect(isAssessmentPayload(validPayload)).toBe(true)
  })

  it('rejects a question without answer options', () => {
    const payload = structuredClone(validPayload)
    payload.questions[0].options = []

    expect(isAssessmentPayload(payload)).toBe(false)
  })

  it('rejects a casino without matching answers', () => {
    const payload = structuredClone(validPayload) as Record<string, unknown>
    const casinos = payload.casinos as Array<Record<string, unknown>>
    delete casinos[0].matchingAnswers

    expect(isAssessmentPayload(payload)).toBe(false)
  })
})
