import { describe, expect, it } from 'vitest'
import { isAssessmentPayload } from '../server/utils/assessmentPayload'
import type { AssessmentPayload } from '../shared/types'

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
      description:
        'A simple choice for new players with a broad selection of slots.',
      features: ['Mobile app'],
      bonus: {
        title: 'Welcome bonus',
        terms: 'New customers only.',
        ctaLabel: 'Claim bonus',
        ctaUrl: 'https://example.com/north-star',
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
    payload.questions[0]!.options = []

    expect(isAssessmentPayload(payload)).toBe(false)
  })

  it('rejects a casino without matching answers', () => {
    const payload = structuredClone(validPayload)
    Reflect.deleteProperty(payload.casinos[0]!, 'matchingAnswers')

    expect(isAssessmentPayload(payload)).toBe(false)
  })
})
