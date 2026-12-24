import express from "express";
import path from "node:path";
import { loadExpenses, loadTraining } from "./src/store.js";
import { train, guess } from "./src/brain.js";
import { summary } from "./src/report.js";

const app = express();
const PORT = process.env.PORT || 3000;
const MONTH_RE = /^\d{4}-(0[1-9]|1[0-2])$/;

app.use(express.static(path.resolve("public")));

function buildModel(expenses) {
  const training = loadTraining();
  const confirmed = expenses
    .filter((e) => e.confirmed && e.category)
    .map((e) => ({ text: e.text, category: e.category }));
  const all = [...training, ...confirmed];
  return all.length > 0 ? train(all) : null;
}

app.get("/api/months", (req, res) => {
  const expenses = loadExpenses();
  const months = [...new Set(expenses.map((e) => e.date.slice(0, 7)))].sort().reverse();
  res.json(months);
});

app.get("/api/summary", (req, res) => {
  const month = String(req.query.month ?? "");
  if (!MONTH_RE.test(month)) {
    return res.status(400).json({ error: "Use ?month=2026-12" });
  }
  const expenses = loadExpenses();
  res.json({ month, ...summary(expenses, month) });
});

app.get("/api/expenses", (req, res) => {
  const month = String(req.query.month ?? "");
  const category = req.query.category ? String(req.query.category) : null;

  let expenses = loadExpenses();
  if (MONTH_RE.test(month)) {
    expenses = expenses.filter((e) => e.date.startsWith(`${month}-`));
  }
  if (category) {
    expenses = expenses.filter((e) => e.category === category);
  }

  expenses.sort((a, b) => b.date.localeCompare(a.date));
  res.json(expenses);
});

app.get("/api/guess", (req, res) => {
  const text = String(req.query.text ?? "").trim();
  if (!text) {
    return res.status(400).json({ error: "Use ?text=uber ride" });
  }
  const model = buildModel(loadExpenses());
  const result = model ? guess(model, text) : { category: "Other", confidence: 0 };
  res.json(result);
});

app.listen(PORT, () => {
  console.log(`SmartSpend running at http://localhost:${PORT}`);
});