
import { students, subjects } from "./classdata.js";
import { writeFileSync } from "node:fs";

import {
    buildResults,
    formatReport,
    subjectStats
} from "./results.js";

// TASK 3: Build student results
const results = buildResults(students, subjects);

// TASK 4: Print formatted report
console.log(formatReport(results));

// TASK 5: Print subject statistics
const stats = subjectStats(students, subjects);

console.log("");

stats.forEach((s) => {
    console.log(
        `${s.subject}: topper ${s.topper} (${s.topMarks}), class average ${s.classAverage}`
    );
});

// TASK 6: Save report to JSON file
const report = {
    createdOn: "2026-12-14",
    results,
    subjects: stats
};

const text = JSON.stringify(report, null, 2);

writeFileSync("report.json", text);

console.log("Report saved to report.json");
