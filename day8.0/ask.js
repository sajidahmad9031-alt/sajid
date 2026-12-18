import { createInterface } from "node:readline/promises";
const rl = createInterface({ input: process.stdin, output: process.stdout });
const name = await rl.question("What is your name? ");
const answer = await rl.question("Do you like Node? (y/n) ");
rl.close();
console.log(`Hi ${name}!`);
console.log(answer.trim().toLowerCase() === "y" ? "Great!" : "You will soon :)");