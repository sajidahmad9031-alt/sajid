
import test from "node:test";
import assert from "node:assert/strict";
import { billText } from "./bill.js";

test("bill with a discount", () => {
  const cart = [
    { item: "Notebook", price: 60, qty: 5 },
    { item: "Pen", price: 20, qty: 10 },
    { item: "Backpack", price: 1500, qty: 1 },
  ];

  assert.equal(
    billText(cart),
    "Notebook: 300\nPen: 200\nBackpack: 1500\nTotal: 1800"
  );
});

test("bill without a discount", () => {
  assert.equal(
    billText([{ item: "Pen", price: 20, qty: 2 }]),
    "Pen: 40\nTotal: 40"
  );
});

test("empty bill", () => {
  assert.equal(billText([]), "Total: 0");
});
