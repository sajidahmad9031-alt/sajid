export function monthBefore(ym) {
  const [yearStr, monthStr] = ym.split("-");
  let year = Number(yearStr);
  let month = Number(monthStr) - 1;

  if (month < 1) {
    month = 12;
    year -= 1;
  }

  return `${year}-${String(month).padStart(2, "0")}`;
}

export function summary(expenses, month) {
  const prefix = `${month}-`;
  const monthExpenses = expenses.filter((e) => e.date.startsWith(prefix));

  if (monthExpenses.length === 0) {
    return {
      count: 0,
      total: 0,
      categories: [],
      topDay: null,
      change: null,
    };
  }

  const total = monthExpenses.reduce((sum, e) => sum + e.amount, 0);
  const byCategory = new Map();
  const byDay = new Map();

  for (const e of monthExpenses) {
    byCategory.set(e.category, (byCategory.get(e.category) ?? 0) + e.amount);
    byDay.set(e.date, (byDay.get(e.date) ?? 0) + e.amount);
  }

  const categories = [...byCategory.entries()]
    .map(([category, amount]) => ({
      category,
      amount,
      percent: Math.round((amount / total) * 100),
    }))
    .sort((a, b) => b.amount - a.amount);

  let topDay = null;
  for (const [date, amount] of byDay.entries()) {
    if (!topDay || amount > topDay.amount) {
      topDay = { date, amount };
    }
  }

  const prevMonth = monthBefore(month);
  const prevTotal = expenses
    .filter((e) => e.date.startsWith(`${prevMonth}-`))
    .reduce((sum, e) => sum + e.amount, 0);

  const change =
    prevTotal > 0 ? Math.round(((total - prevTotal) / prevTotal) * 100) : null;

  return {
    count: monthExpenses.length,
    total,
    categories,
    topDay,
    change,
  };
}

export function bar(percent, width = 10) {
  if (percent <= 0) return "";
  const filled = Math.max(1, Math.min(width, Math.round((percent / 100) * width)));
  return "█".repeat(filled);
}