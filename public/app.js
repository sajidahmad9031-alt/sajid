const monthSelect = document.getElementById("monthSelect");
const totalAmount = document.getElementById("totalAmount");
const expenseCount = document.getElementById("expenseCount");
const monthChange = document.getElementById("monthChange");
const barsEl = document.getElementById("bars");
const clearFilterBtn = document.getElementById("clearFilter");
const guessInput = document.getElementById("guessInput");
const guessOutput = document.getElementById("guessOutput");
const expenseList = document.getElementById("expenseList");

let activeMonth = "";
let activeCategory = null;

function formatINR(paise) {
  const rupees = Math.floor(Math.abs(paise) / 100);
  const rem = String(Math.abs(paise) % 100).padStart(2, "0");
  const sign = paise < 0 ? "-" : "";
  return `${sign}₹${new Intl.NumberFormat("en-IN").format(rupees)}.${rem}`;
}

async function loadMonths() {
  const res = await fetch("/api/months");
  const months = await res.json();

  monthSelect.replaceChildren(
    ...months.map((m) => {
      const opt = document.createElement("option");
      opt.value = m;
      opt.textContent = m;
      return opt;
    })
  );

  if (months.length > 0) {
    activeMonth = months[0];
    await refresh();
  }
}

async function refresh() {
  if (!activeMonth) return;

  const [sumRes, expRes] = await Promise.all([
    fetch(`/api/summary?month=${encodeURIComponent(activeMonth)}`),
    fetch(
      `/api/expenses?month=${encodeURIComponent(activeMonth)}` +
        (activeCategory ? `&category=${encodeURIComponent(activeCategory)}` : "")
    ),
  ]);

  const sum = await sumRes.json();
  const expenses = await expRes.json();

  totalAmount.textContent = formatINR(sum.total);
  expenseCount.textContent = String(sum.count);
  monthChange.textContent =
    sum.change === null ? "—" : `${sum.change > 0 ? "+" : ""}${sum.change}%`;

  const biggest = sum.categories[0]?.amount ?? 1;
  barsEl.replaceChildren(
    ...sum.categories.map((c) => {
      const row = document.createElement("button");
      row.type = "button";
      row.className = "bar-row" + (activeCategory === c.category ? " active" : "");

      const label = document.createElement("span");
      label.className = "bar-label";
      label.textContent = c.category;

      const track = document.createElement("span");
      track.className = "bar-track";
      const fill = document.createElement("span");
      fill.className = "bar-fill";
      fill.style.width = `${(c.amount / biggest) * 100}%`;
      track.append(fill);

      const amt = document.createElement("span");
      amt.className = "bar-amount";
      amt.textContent = formatINR(c.amount);

      row.append(label, track, amt);
      row.addEventListener("click", () => {
        activeCategory = activeCategory === c.category ? null : c.category;
        clearFilterBtn.hidden = !activeCategory;
        refresh();
      });
      return row;
    })
  );

  expenseList.replaceChildren(
    ...expenses.map((e) => {
      const row = document.createElement("div");
      row.className = "expense-row";

      const date = document.createElement("span");
      date.textContent = e.date;
      const text = document.createElement("span");
      text.textContent = e.text;
      const cat = document.createElement("span");
      cat.textContent = e.category ?? "Other";
      const amt = document.createElement("span");
      amt.className = "amount";
      amt.textContent = formatINR(e.amount);

      row.append(date, text, cat, amt);
      return row;
    })
  );
}

monthSelect.addEventListener("change", () => {
  activeMonth = monthSelect.value;
  activeCategory = null;
  clearFilterBtn.hidden = true;
  refresh();
});

clearFilterBtn.addEventListener("click", () => {
  activeCategory = null;
  clearFilterBtn.hidden = true;
  refresh();
});

guessInput.addEventListener("input", async () => {
  const query = guessInput.value.trim();
  if (!query) {
    guessOutput.textContent = "Type an expense to test the classifier.";
    return;
  }

  const res = await fetch(`/api/guess?text=${encodeURIComponent(query)}`);
  const data = await res.json();

  // Throw away late answers if the user kept typing
  if (guessInput.value.trim() !== query) return;

  const pct = Math.round(data.confidence * 100);
  guessOutput.textContent = `I think: ${data.category} (${pct}% sure)`;
});

loadMonths();