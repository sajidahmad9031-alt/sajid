const AMOUNT_RE = /^(?:\d{1,3}(?:,\d{3})*|\d+)(?:\.\d{1,2})?$/;

export function parseAmount(input) {
  if (typeof input !== "string") {
    throw new Error("not an amount");
  }

  const trimmed = input.trim();
  if (!AMOUNT_RE.test(trimmed)) {
    throw new Error("not an amount");
  }

  const [wholePart, fracPart = ""] = trimmed.split(".");
  const digits = wholePart.replaceAll(",", "");
  const paise = Math.round(Number(digits) * 100 + Number(fracPart.padEnd(2, "0")));

  if (!Number.isSafeInteger(paise) || paise <= 0) {
    throw new Error("not an amount");
  }

  return paise;
}

export function formatAmount(paise) {
  if (!Number.isSafeInteger(paise)) {
    throw new Error("not an amount");
  }

  const sign = paise < 0 ? "-" : "";
  const abs = Math.abs(paise);
  const rupees = Math.floor(abs / 100);
  const rem = String(abs % 100).padStart(2, "0");

  const formattedRupees = new Intl.NumberFormat("en-IN").format(rupees);
  return `${sign}₹${formattedRupees}.${rem}`;
}
