
import test from "node:test";
import assert from "node:assert/strict";

import { check, points, rankOf } from "./game.js";

const question = {
    q: "2 + 2?",
    options: ["3", "4", "5"],
    answer: 1
};

test("check correct answer", () => {
    assert.strictEqual(check(question, "2"), "right");
});

test("check wrong answer", () => {
    assert.strictEqual(check(question, "1"), "wrong");
});

test("check invalid answers", () => {
    for (const answer of ["0", "4", "", "two", "1.5"]) {
        assert.strictEqual(check(question, answer), "invalid");
    }
});

test("calculate points", () => {
    assert.strictEqual(points("right", 9, 1), 10);
    assert.strictEqual(points("right", 5, 1), 15);
    assert.strictEqual(points("wrong", 1, 0), 0);
    assert.strictEqual(points("right", 9, 2), 10);
    assert.strictEqual(points("right", 9, 3), 20);
    assert.strictEqual(points("right", 2, 4), 30);
});

test("calculate rank", () => {
    const scores = [90, 60, 60, 20];

    assert.strictEqual(rankOf(100, scores), 1);
    assert.strictEqual(rankOf(60, scores), 2);
    assert.strictEqual(rankOf(10, scores), 5);
});
