import { retry } from "./retry.js";
import { performance } from "node:perf_hooks";

const start = performance.now();

function showTime(message) {
  const seconds = ((performance.now() - start) / 1000).toFixed(1);
  console.log(`${seconds}s  ${message}`);
}

async function job(attempt) {
  showTime(`try ${attempt}`);

  if (attempt < 4) {
    throw new Error("Network failed");
  }

  return "got it";
}

try {
  const result = await retry(job, {
    tries: 4,
    waitMs: 500,
  });

  showTime(result);
} catch (err) {
  console.error(err.message);
}