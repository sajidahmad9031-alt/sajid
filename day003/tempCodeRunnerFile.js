
import { products } from "./data.js";

import {
  underPrice,
  topRated,
  totalByCategory,
  avgRatingByCategory,
  search,
  uniqueCategories,
  countByCategory
} from "./utils.js";

// TASK 2
console.log(`Products loaded: ${products.length}`);

// TASK 3
console.log("(a) Under 2000:", underPrice(products, 2000));

console.log("(b) Top 3:", topRated(products, 3));

// TASK 4
console.log("(c) Total by category:", totalByCategory(products));

console.log("(d) Avg rating:", avgRatingByCategory(products));

// TASK 5
console.log('(e) Search "lap":', search(products, "lap"));

const electronics = products
  .filter((p) => p.category === "electronics")
  .toSorted((a, b) => a.price - b.price);

console.table(electronics, ["name", "price", "rating"]);


import {
  underPrice,
  topRated,
  totalByCategory,
  avgRatingByCategory,
  search,
  uniqueCategories,
  countByCategory,
  priceStats
} from "./utils.js";
// TASK 7