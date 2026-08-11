import { describe, expect, it } from 'vitest'
import { matchCasinos } from '../app/utils/matchCasinos.js'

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
  {
    id: 'summit-play',
    name: 'Summit Play',
    matchingAnswers: ['experienced-player', 'fast-payouts', 'live-casino', 'live-games', 'desktop'],
  },
]

describe('matchCasinos', () => {
  it('returns an empty list for empty casinos', () => {
    expect(matchCasinos([], { experience: 'new-player' })).toEqual([])
  })

  it('ranks the best matching casino first', () => {
    const ranked = matchCasinos(casinos, {
      experience: 'new-player',
      priority: 'welcome-bonus',
      'play-style': 'slots',
      device: 'mobile',
    })

    expect(ranked.map(casino => casino.id)).toEqual(['north-star', 'lucky-lantern'])
    expect(ranked[0].matchScore).toBe(4)
    expect(ranked[1].matchScore).toBe(3)
  })

  it('keeps API order when scores are tied', () => {
    const ranked = matchCasinos(casinos, {
      experience: 'experienced-player',
      priority: 'fast-payouts',
    })

    expect(ranked.map(casino => casino.id)).toEqual(['harbour-bet', 'summit-play'])
    expect(ranked[0].matchScore).toBe(2)
    expect(ranked[1].matchScore).toBe(2)
  })

  it('omits casinos with zero matches', () => {
    const ranked = matchCasinos(casinos, {})

    expect(ranked).toEqual([])
  })
})
