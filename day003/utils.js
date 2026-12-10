
export function underPrice(list, max) {
  return list
    .filter((p) => p.price < max)
    .map((p) => p.name);
}

export function topRated(list, n) {
  return list
    .toSorted((a, b) => b.rating - a.rating)
    .slice(0, n)
    .map((p) => `${p.name} (${p.rating})`);
}

export function totalByCategory(list) {
  return list.reduce((totals, p) => {
    totals[p.category] = (totals[p.category] || 0) + p.price;
    return totals;
  }, {});
}

export function avgRatingByCategory(list) {
  const groups = Object.groupBy(list, (p) => p.category);

  const result = {};

  for (const [category, items] of Object.entries(groups)) {
    const total = items.reduce((sum, p) => sum + p.rating, 0);
    const avg = total / items.length;

    result[category] = Number(avg.toFixed(2));
  }

  return result;
}

export function search(list, term) {
  const t = term.toLowerCase();

  return list
    .filter((p) => p.name.toLowerCase().includes(t))
    .map((p) => p.name);
}

export function uniqueCategories(list) {
  const set = new Set(list.map((p) => p.category));

  return [...set];
}

export function countByCategory(list) {
  const groups = Object.groupBy(list, (p) => p.category);

  const pairs = Object.entries(groups).map(([category, items]) => [
    category,
    items.length
  ]);

  return Object.fromEntries(pairs);
}
