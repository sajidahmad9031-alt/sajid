export function words(text) {
  return text
    .toLowerCase()
    .replace(/[^a-z\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w.length >= 3);
}

export function train(examples) {
  const vocabulary = new Set();
  const categories = new Map();
  let total = 0;

  for (const { text, category } of examples) {
    total++;
    if (!categories.has(category)) {
      categories.set(category, { count: 0, words: new Map(), wordTotal: 0 });
    }

    const bucket = categories.get(category);
    bucket.count++;

    for (const token of words(text)) {
      vocabulary.add(token);
      bucket.words.set(token, (bucket.words.get(token) ?? 0) + 1);
      bucket.wordTotal++;
    }
  }

  return { total, vocabulary, categories };
}

export function guess(model, text) {
  const tokens = words(text);
  const knownTokens = tokens.filter((token) => model.vocabulary.has(token));

  if (knownTokens.length === 0 || model.total === 0) {
    return { category: "Other", confidence: 0 };
  }

  const vocabSize = model.vocabulary.size;
  const scores = [];

  for (const [category, bucket] of model.categories.entries()) {
    let logScore = Math.log(bucket.count / model.total);
    const denominator = bucket.wordTotal + vocabSize;

    for (const token of knownTokens) {
      const count = bucket.words.get(token) ?? 0;
      logScore += Math.log((count + 1) / denominator);
    }

    scores.push({ category, logScore });
  }

  const bestScore = Math.max(...scores.map((s) => s.logScore));
  const sumExp = scores.reduce((sum, s) => sum + Math.exp(s.logScore - bestScore), 0);

  scores.sort((a, b) => b.logScore - a.logScore);
  const best = scores[0];
  const confidence = 1 / sumExp;

  return { category: best.category, confidence };
}

export function exam(examples) {
  const trainExamples = [];
  const testExamples = [];

  examples.forEach((item, index) => {
    if ((index + 1) % 5 === 0) {
      testExamples.push(item);
    } else {
      trainExamples.push(item);
    }
  });

  const model = train(trainExamples);
  let right = 0;

  for (const item of testExamples) {
    const prediction = guess(model, item.text);
    if (prediction.category === item.category) {
      right++;
    }
  }

  return { questions: testExamples.length, right };
}