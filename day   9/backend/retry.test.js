import test from "node:test";
import assert from "node:assert/strict";
import { retry } from "./retry.js";

test("works the first time: the job runs once", async () => {
  let calls = 0;

  const result = await retry(
    async () => {
      calls++;
      return "ok";
    },
    { waitMs: 1 }
  );

  assert.equal(result, "ok");
  assert.equal(calls, 1);
});

test("fails twice, then works", async () => {
  const job = async (attempt) => {
    if (attempt < 3) {
      throw new Error("network down");
    }

    return `worked on try ${attempt}`;
  };

  assert.equal(
    await retry(job, { tries: 3, waitMs: 1 }),
    "worked on try 3"
  );
});

test("gives up after the last try, with the real error", async () => {
  let calls = 0;

  const job = async () => {
    calls++;
    throw new Error("network down");
  };

  await assert.rejects(
    retry(job, { tries: 4, waitMs: 1 }),
    /network down/
  );

  assert.equal(calls, 4);
});