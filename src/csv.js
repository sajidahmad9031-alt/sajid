import { parseAmount } from "./money.js";

function parseCsvLine(line) {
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

function isRealDate(value) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;

  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);

  const dt = new Date(Date.UTC(year, month - 1, day));
  return (
    dt.getUTCFullYear() === year &&
    dt.getUTCMonth() === month - 1 &&
    dt.getUTCDate() === day
  );
}

export function readExpenses(content) {
  const normalized = content.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const lines = normalized.split("\n");

  const good = [];
  const bad = [];

  for (let i = 1; i < lines.length; i++) {
    const lineNumber = i + 1;
    const raw = lines[i];
    if (raw.trim() === "") continue;

    const [dateRaw = "", textRaw = "", amountRaw = ""] = parseCsvLine(raw);
    const date = dateRaw.trim();
    const text = textRaw.trim();
    const amountStr = amountRaw.trim();

    if (!isRealDate(date)) {
      bad.push({ line: lineNumber, reason: "not a real date", raw });
      continue;
    }
    if (!text) {
      bad.push({ line: lineNumber, reason: "text is missing", raw });
      continue;
    }

    let amount;
    try {
      amount = parseAmount(amountStr);
    } catch {
      bad.push({ line: lineNumber, reason: "not an amount", raw });
      continue;
    }

    good.push({ date, text, amount });
  }

  return { good, bad };
}

function expenseKey(e) {
  return `${e.date}\0${e.text}\0${e.amount}`;
}

export function onlyNew(existing, incoming) {
  const counts = new Map();
  for (const item of existing) {
    const k = expenseKey(item);
    counts.set(k, (counts.get(k) ?? 0) + 1);
  }

  const added = [];
  for (const item of incoming) {
    const k = expenseKey(item);
    const remaining = counts.get(k) ?? 0;
    if (remaining > 0) {
      counts.set(k, remaining - 1);
    } else {
      added.push(item);
    }
  }
  return added;
}