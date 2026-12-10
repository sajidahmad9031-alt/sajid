
import { products } from "./data.js";

import {
    underPrice,
    topRated
} from "./utils.js";

console.log(`Products loaded: ${products.length}`);

console.log("(a) Under 2000:", underPrice(products, 2000));

console.log("(b) Top 3:", topRated(products, 3));
