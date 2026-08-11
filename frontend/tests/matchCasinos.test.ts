import { describe, expect, it } from 'vitest'
import { matchCasinos } from '../app/utils/matchCasinos'
import type { Casino } from '../app/types/assessment'

const casinos: Casino[] = [
  {
    id: 'north-star',
    name: 'North Star Casino',
    matchingAnswers: ['new-player', 'welcome-bonus', 'slots', 'mobile'],
    bonus: { title: '100% match up to $500' },
  },
  {
    id: 'harbour-bet',
    name: 'Harbour Bet',
    matchingAnswers: ['experienced-player', 'fast-payouts', 'sports-betting', 'desktop'],
    bonus: { title: 'Bet $20, get $100' },
  },
  {
    id: 'lucky-lantern',
    name: 'Lucky Lantern',
    matchingAnswers: ['new-player', 'welcome-bonus', 'live-casino', 'live-games', 'mobile'],
    bonus: { title: 'Up to $750 welcome package' },
  },
  {
    id: 'summit-play',
    name: 'Summit Play',
    matchingAnswers: ['experienced-player', 'fast-payouts', 'live-casino', 'live-games', 'desktop'],
    bonus: { title: '50% match up to $1,000' },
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
