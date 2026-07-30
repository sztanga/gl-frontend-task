import type {
  AssessmentOptionId,
  Casino,
  CasinoRecommendation,
} from "../../shared/types";

interface ScoredCasino {
  casino: Casino;
  score: number;
  casinoIdx: number;
}

const getScoredCasinos = (
  casinos: Casino[],
  selectedAnswers: AssessmentOptionId[]
) => {
  return casinos.map(
    (casino, casinoIdx): ScoredCasino => ({
      casino,
      score: getCasinoScore(casino, selectedAnswers),
      casinoIdx,
    })
  )
};

const getCasinoScore = (
  casino: Casino,
  selectedAnswers: AssessmentOptionId[],
): number => {
  return selectedAnswers.reduce(
    (score, answerId) =>
      casino.matchingAnswers.includes(answerId) ? score + 1 : score,
    0,
  );
};

const getSortedScoredCasinos = (
  scoredCasinos: ScoredCasino[],
): ScoredCasino[] => {
  return scoredCasinos.toSorted(
    (firstCasino, secondCasino) =>
      secondCasino.score - firstCasino.score ||
      firstCasino.casinoIdx - secondCasino.casinoIdx,
  );
};

export const rankCasinos = (
  casinos: Casino[],
  selectedAnswers: AssessmentOptionId[],
): CasinoRecommendation[] => {
  const scoredCasinos = getScoredCasinos(casinos, selectedAnswers);

  return getSortedScoredCasinos(scoredCasinos).map((scoredCasino) => {
    const { casino, score } = scoredCasino;

    return { casino, score };
  });
}
