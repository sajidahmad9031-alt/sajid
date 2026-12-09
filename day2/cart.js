const cart = [
  { item: "Notebook", price: 60, qty: 5 },
  { item: "Pen", price: 20, qty: 10 },
  { item: "Backpack", price: 1500, qty: 1 },
];

let subtotal = 0;

for (const line of cart) {
  const lineTotal = line.price * line.qty;
  subtotal += lineTotal;
  console.log(`${line.item.padEnd(10)} ${line.price} x ${line.qty} = ${lineTotal}`);
}

const discount = subtotal > 1000 ? subtotal * 0.1 : 0;

console.log(`Subtotal: ${subtotal}`);
console.log(`Discount: ${discount}`);
console.log(`Total: ${subtotal - discount}`);
