import { describe, expect, it } from 'vitest'
import {
  getRankedRecommendations,
  getRecommendationResult,
  getSelectedAnswerIds,
  scoreCasino,
} from '../app/utils/recommendations.js'

const casinos = [
  {
    id: 'north-star',
    name: 'North Star Casino',
    matchingAnswers: ['new-player', 'welcome-bonus', 'slots', 'mobile'],
  },
  {
    id: 'harbour-bet',
    name: 'Harbour Bet',
    matchingAnswers: ['experienced-player', 'fast-payouts', 'sports-betting', 'desktop'],
  },
  {
    id: 'lucky-lantern',
    name: 'Lucky Lantern',
    matchingAnswers: ['new-player', 'welcome-bonus', 'live-casino', 'live-games', 'mobile'],
  },
]

describe('recommendations', () => {
  it('normalizes answers from a question answer map', () => {
    expect(getSelectedAnswerIds({
      experience: 'new-player',
      priority: 'welcome-bonus',
      ignored: null,
    })).toEqual(['new-player', 'welcome-bonus'])
  })

  it('scores a casino by matched answer ids', () => {
    expect(scoreCasino(casinos[0], ['new-player', 'mobile', 'desktop'])).toMatchObject({
      score: 2,
      matchedAnswerIds: ['new-player', 'mobile'],
    })
  })

  it('returns the best match and alternatives by descending score', () => {
    const result = getRecommendationResult(casinos, ['new-player', 'welcome-bonus', 'live-games', 'mobile'])

    expect(result.bestMatch.casino.id).toBe('lucky-lantern')
    expect(result.bestMatch.score).toBe(4)
    expect(result.alternatives.map(recommendation => recommendation.casino.id)).toEqual(['north-star'])
  })

  it('preserves API order when scores are tied', () => {
    const ranked = getRankedRecommendations(casinos, ['new-player', 'welcome-bonus'])

    expect(ranked.map(recommendation => recommendation.casino.id)).toEqual([
      'north-star',
      'lucky-lantern',
      'harbour-bet',
    ])
  })

  it('returns no best match when no selected answers match', () => {
    const result = getRecommendationResult(casinos, ['unmatched-answer'])

    expect(result.bestMatch).toBeNull()
    expect(result.alternatives).toEqual([])
  })
})
