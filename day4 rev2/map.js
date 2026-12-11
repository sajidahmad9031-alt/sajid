const stock = new Map();
stock.set("pen", 120);
stock.set("bag", 8);
console.log(stock.get("pen")); // 120
console.log(stock.size); // 2
for (const [item, qty] of stock) {
 console.log(`${item}: ${qty}`); // pen: 120 / bag: 8
}