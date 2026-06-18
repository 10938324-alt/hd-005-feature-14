export function averageRating(reviews = []) {
  if (!reviews.length) return 0;
  const sum = reviews.reduce((total, review) => total + Number(review.rating || 0), 0);
  return Number((sum / reviews.length).toFixed(1));
}

export function favorableRate(reviews = []) {
  if (!reviews.length) return 0;
  const favorable = reviews.filter((review) => Number(review.rating) >= 4).length;
  return Number(((favorable / reviews.length) * 100).toFixed(0));
}

export function leaderboardScore(tool) {
  const goodRate = favorableRate(tool.ownerReviews);
  return Number((tool.shareCount * 0.65 + goodRate * 0.35).toFixed(2));
}

export function borrowerReputationScore(borrowerReviews = []) {
  if (!borrowerReviews.length) return 0;

  const total = borrowerReviews.length;

  const onTimeCount = borrowerReviews.filter((r) => r.returnedOnTime === true).length;
  const onTimeRate = total > 0 ? onTimeCount / total : 0;

  const goodConditionCount = borrowerReviews.filter((r) => r.toolConditionGood === true).length;
  const goodConditionRate = total > 0 ? goodConditionCount / total : 0;

  const avgRating = averageRating(borrowerReviews) / 5;

  const score = onTimeRate * 0.4 + goodConditionRate * 0.35 + avgRating * 0.25;
  return Number((score * 100).toFixed(0));
}

export function getMonthlyReputationHistory(borrowerReviews = [], months = 3) {
  if (!borrowerReviews.length) return [];

  const now = new Date();
  const result = [];

  for (let i = months - 1; i >= 0; i--) {
    const targetDate = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const year = targetDate.getFullYear();
    const month = targetDate.getMonth();

    const monthReviews = borrowerReviews.filter((r) => {
      const d = new Date(r.createdAt);
      return d.getFullYear() === year && d.getMonth() === month;
    });

    result.push({
      month: `${year}-${String(month + 1).padStart(2, '0')}`,
      label: `${month + 1}月`,
      score: borrowerReputationScore(monthReviews),
      count: monthReviews.length
    });
  }

  return result;
}

export function isReputationDeclining(history = []) {
  const valid = history.filter((h) => h.count > 0);
  if (valid.length < 2) return false;

  for (let i = 1; i < valid.length; i++) {
    if (valid[i].score >= valid[i - 1].score) return false;
  }
  return true;
}
