import fs from "node:fs";
import path from "node:path";

function parseCsvRow(line) {
  const fields = [];
  let current = "";
  let inQuotes = false;

  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === "," && !inQuotes) {
      fields.push(current);
      current = "";
    } else {
      current += ch;
    }
  }
  fields.push(current);
  return fields;
}

export function loadExpenses(filePath = path.resolve("expenses.json")) {
  try {
    const raw = fs.readFileSync(filePath, "utf8");
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    if (err?.code === "ENOENT") return [];
    throw err;
  }
}

export function saveExpenses(expenses, filePath = path.resolve("expenses.json")) {
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, JSON.stringify(expenses, null, 2) + "\n", "utf8");
}

export function loadTraining(filePath = path.resolve("data", "training.csv")) {
  try {
    const raw = fs.readFileSync(filePath, "utf8");
    const lines = raw.replace(/\r\n/g, "\n").split("\n").filter((l) => l.trim() !== "");
    if (lines.length <= 1) return [];

    const examples = [];
    for (let i = 1; i < lines.length; i++) {
      const cols = parseCsvRow(lines[i]);
      const category = (cols.at(-1) ?? "").trim();
      const text = cols.slice(0, -1).join(",").trim();
      if (text && category) {
        examples.push({ text, category });
      }
    }
    return examples;
  } catch (err) {
    if (err?.code === "ENOENT") return [];
    throw err;
  }
}