const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
console.log("A");
setTimeout(() => console.log("B"), 100);
setTimeout(() => console.log("C"), 0);
Promise.resolve().then(() => console.log("D"));
console.log("E");
await sleep(200);
console.log("F (after 200 ms)");
