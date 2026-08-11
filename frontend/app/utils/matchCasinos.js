/**
 * Rank casinos by how many selected answer option ids appear in matchingAnswers.
 * Only casinos with at least one match are returned. Ties keep the original API order.
 *
 * @param {Array<{ id: string, matchingAnswers?: string[] }>} casinos
 * @param {Record<string, string>} answers map of questionId -> optionId
 * @returns {Array<object & { matchScore: number }>}
 */
export function matchCasinos(casinos, answers) {
  if (!Array.isArray(casinos) || casinos.length === 0) {
    return []
  }

  const selectedIds = new Set(
    Object.values(answers || {}).filter(id => typeof id === 'string' && id.length > 0),
  )

  return casinos
    .map((casino, index) => {
      const matchingAnswers = Array.isArray(casino.matchingAnswers)
        ? casino.matchingAnswers
        : []

      const matchScore = matchingAnswers.reduce(
        (score, answerId) => score + (selectedIds.has(answerId) ? 1 : 0),
        0,
      )

      return {
        ...casino,
        matchScore,
        _index: index,
      }
    })
    .filter(casino => casino.matchScore > 0)
    .sort((a, b) => {
      if (b.matchScore !== a.matchScore) {
        return b.matchScore - a.matchScore
      }

      return a._index - b._index
    })
    .map(({ _index, ...casino }) => casino)
}
