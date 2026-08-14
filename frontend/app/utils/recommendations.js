export function getSelectedAnswerIds(answersByQuestion) {
  return Object.values(answersByQuestion).filter(answer => typeof answer === 'string')
}

export function scoreCasino(casino, selectedAnswerIds) {
  const selectedAnswers = new Set(selectedAnswerIds)
  const matchedAnswerIds = casino.matchingAnswers.filter(answerId => selectedAnswers.has(answerId))

  return {
    casino,
    score: matchedAnswerIds.length,
    matchedAnswerIds,
  }
}

export function getRankedRecommendations(casinos, selectedAnswerIds) {
  return casinos
    .map((casino, index) => ({
      ...scoreCasino(casino, selectedAnswerIds),
      index,
    }))
    .sort((left, right) => {
      if (right.score !== left.score) {
        return right.score - left.score
      }

      return left.index - right.index
    })
}

export function getRecommendationResult(casinos, selectedAnswerIds, maxAlternatives = 3) {
  const rankedRecommendations = getRankedRecommendations(casinos, selectedAnswerIds)
  const bestMatch = rankedRecommendations[0]?.score > 0 ? rankedRecommendations[0] : null
  const alternatives = bestMatch
    ? rankedRecommendations.slice(1).filter(recommendation => recommendation.score > 0).slice(0, maxAlternatives)
    : []

  return {
    bestMatch,
    alternatives,
    rankedRecommendations,
  }
}
