import { describe, expect, it } from 'vitest'
import { rankCasinos } from '../app/utils/rankCasinos'
import type { AssessmentOptionId, Casino } from '../shared/types'

const createCasino = (
  id: string,
  matchingAnswers: AssessmentOptionId[],
): Casino => ({
  id,
  name: id,
  description: `${id} description`,
  features: [],
  bonus: {
    title: `${id} bonus`,
    terms: `${id} terms`,
    ctaLabel: `${id} CTA`,
    ctaUrl: `https://example.com/${id}`,
  },
  matchingAnswers,
})

describe('rankCasinos', () => {
  it('scores and ranks every casino by matching answers', () => {
    const casinos = [
      createCasino('one-match', ['new-player']),
      createCasino('no-matches', ['desktop']),
      createCasino('two-matches', ['new-player', 'slots']),
    ]

    const recommendations = rankCasinos(casinos, ['new-player', 'slots'])

    expect(
      recommendations.map(({ casino, score }) => ({
        id: casino.id,
        score,
      })),
    ).toEqual([
      { id: 'two-matches', score: 2 },
      { id: 'one-match', score: 1 },
      { id: 'no-matches', score: 0 },
    ])
  })

  it('preserves the API order when casinos have equal scores', () => {
    const casinos = [
      createCasino('first', ['new-player']),
      createCasino('second', ['new-player']),
      createCasino('third', ['desktop']),
    ]

    const recommendations = rankCasinos(casinos, ['new-player'])

    expect(recommendations.map(({ casino }) => casino.id)).toEqual([
      'first',
      'second',
      'third',
    ])
  })

  it('does not mutate the original casino array', () => {
    const casinos = [
      createCasino('first', ['desktop']),
      createCasino('second', ['new-player']),
    ]
    const originalCasinos = structuredClone(casinos)

    rankCasinos(casinos, ['new-player'])

    expect(casinos).toEqual(originalCasinos)
  })
})
