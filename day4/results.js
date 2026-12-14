
import { getGrade, average } from "./grades-lib.js";

// TASK 3: Build results and rankings
export function buildResults(students, subjects) {
    const results = students.map((s) => {
        const marks = subjects.map((sub) => s[sub]);

        const total = marks.reduce((sum, n) => sum + n, 0);

        return {
            name: s.name,
            total,
            average: average(marks),
            grade: getGrade(average(marks))
        };
    });

    return results
        .toSorted((a, b) => b.total - a.total)
        .map((r, i) => ({
            rank: i + 1,
            ...r
        }));
}

// TASK 4: Format the report
export function formatReport(results) {
    const lines = [
        "Rank".padEnd(6) +
        "Name".padEnd(8) +
        "Total".padEnd(7) +
        "Average".padEnd(9) +
        "Grade"
    ];

    results.forEach((r) => {
        lines.push(
            `${String(r.rank).padEnd(6)}${r.name.padEnd(8)}${String(r.total).padEnd(7)}${String(r.average).padEnd(9)}${r.grade}`
        );
    });

    return lines.join("\n");
}

// TASK 5: Subject toppers and class averages
export function subjectStats(students, subjects) {
    return subjects.map((sub) => {
        const topper = students.reduce((best, s) =>
            s[sub] > best[sub] ? s : best
        );

        return {
            subject: sub,
            topper: topper.name,
            topMarks: topper[sub],
            classAverage: average(
                students.map((s) => s[sub])
            )
        };
    });
}
