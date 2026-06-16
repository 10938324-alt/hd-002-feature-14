export function getAverageRating(reviews = []) {
  if (!reviews.length) return 0;
  const total = reviews.reduce((sum, review) => sum + Number(review.rating || 0), 0);
  return Number((total / reviews.length).toFixed(1));
}

export function getPositiveRate(reviews = []) {
  if (!reviews.length) return 0;
  const positiveCount = reviews.filter((review) => Number(review.rating) >= 4).length;
  return Number(((positiveCount / reviews.length) * 100).toFixed(0));
}

export function getReputationScore(skill) {
  const averageRating = getAverageRating(skill.reviews);
  const positiveRate = getPositiveRate(skill.reviews);
  const completionWeight = Math.min(skill.completedCount * 2, 40);
  return Math.round(averageRating * 12 + positiveRate * 0.35 + completionWeight);
}

export function getRankingScore(skill) {
  const positiveRate = getPositiveRate(skill.reviews);
  const averageRating = getAverageRating(skill.reviews);
  return skill.completedCount * 3 + positiveRate * 0.45 + averageRating * 8;
}

export function getStatusLabel(status, options) {
  return options.find((item) => item.value === status)?.label || status;
}
