export function cosineSimilarity(a, b) {
  const dot = a.reduce((sum, val, i) => sum + val * b[i], 0);

  const magA = Math.sqrt(a.reduce((sum, val) => sum + val ** 2, 0));
  const magB = Math.sqrt(b.reduce((sum, val) => sum + val ** 2, 0));

  return dot / (magA * magB);
}

export function getAlpha(historyCount) {
  if (historyCount < 5) return 0.8;
  if (historyCount < 20) return 0.5;
  return 0.2;
}

export function hybridScore(llm, cf, alpha) {
  return alpha * llm + (1 - alpha) * cf;
}