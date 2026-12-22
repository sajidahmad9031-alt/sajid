
import test from "node:test";
import assert from "node:assert/strict";
import { shuffle, parseCsvLine } from "./challenges.js";

test("shuffle returns a new array", () => {
    const original = [1, 2, 3, 4, 5];
    assert.notStrictEqual(shuffle(original), original);
});

test("shuffle does not change original array", () => {
    const original = [1, 2, 3, 4, 5];
    const copy = [...original];

    shuffle(original);

    assert.deepStrictEqual(original, copy);
});

test("shuffle keeps all elements", () => {
    const original = [1, 2, 3, 4, 5];

    assert.deepStrictEqual(
        [...shuffle(original)].sort(),
        [...original].sort()
    );
});

test("parse simple CSV line", () => {
    assert.deepStrictEqual(
        parseCsvLine("Sajid,25,India"),
        ["Sajid", "25", "India"]
    );
});

test("parse empty fields", () => {
    assert.deepStrictEqual(
        parseCsvLine("Sajid,,India"),
        ["Sajid", "", "India"]
    );
});

test("parse comma inside quotes", () => {
    assert.deepStrictEqual(
        parseCsvLine('Sajid,25,"Delhi, India"'),
        ["Sajid", "25", "Delhi, India"]
    );
});

test("parse escaped quotes", () => {
    assert.deepStrictEqual(
        parseCsvLine('Sajid,"He said ""Hello""",India'),
        ["Sajid", 'He said "Hello"', "India"]
    );
});
