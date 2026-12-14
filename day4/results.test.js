
import test from "node:test";
import assert from "node:assert/strict";

import { getGrade, average } from "./grades-lib.js";
import { buildResults } from "./results.js";

// TEST 1: Grade A
test("getGrade gives A for 95", () => {
    assert.equal(getGrade(95), "A");
});

// TEST 2: Grade F
test("getGrade gives F below the pass mark", () => {
    assert.equal(getGrade(39), "F");
});

// TEST 3: Average calculation
test("average rounds to 2 decimals", () => {
    assert.equal(average([88, 92, 79]), 86.33);
});

// TEST 4: Highest total gets rank 1
test("buildResults ranks the highest total first", () => {
    const students = [
        { name: "A", maths: 60, science: 70 },
        { name: "B", maths: 90, science: 95 }
    ];

    const subjects = ["maths", "science"];

    const results = buildResults(students, subjects);

    assert.equal(results[0].name, "B");
    assert.equal(results[0].rank, 1);
});

// TEST 5: Check total, average and grade
test("buildResults gives total, average and grade", () => {
    const students = [
        { name: "C", maths: 70, science: 90 }
    ];

    const subjects = ["maths", "science"];

    const results = buildResults(students, subjects);

    assert.deepEqual(results[0], {
        rank: 1,
        name: "C",
        total: 160,
        average: 80,
        grade: "B"
    });
});
