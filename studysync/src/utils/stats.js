export function calculateStats(sessions) {
  let totalTime = 0;
  let attempted = 0;
  let correct = 0;

  sessions.forEach((s) => {
    totalTime += s.timeSpent;
    attempted += s.problemsAttempted;
    correct += s.correctAnswers;
  });

  const accuracy = attempted
    ? ((correct / attempted) * 100).toFixed(2)
    : 0;

  return { totalTime, accuracy };
}
export function generateInsights(sessions) {
  const insights = [];

  sessions.forEach((s) => {
    const acc = (s.correctAnswers / s.problemsAttempted) * 100;
    if (acc < 50) insights.push(`Weak in ${s.topic}`);
  });

  return insights;
}
