import { createInterface } from "node:readline/promises";
import { stdin, stdout } from "node:process";
import { readFile, writeFile } from "node:fs/promises";
import { performance } from "node:perf_hooks";

import { check, points, rankOf } from "./game.js";
import { shuffle } from "../challenges.js";

const QUESTIONS_FILE = new URL("./questions.json", import.meta.url);
const SCORES_FILE = new URL("./highscores.json", import.meta.url);

const rl = createInterface({
    input: stdin,
    output: stdout
});

async function readJson(file, fallback) {
    try {
        const data = await readFile(file, "utf8");
        return JSON.parse(data);
    } catch (error) {
        if (error.code === "ENOENT") {
            return fallback;
        }
        throw error;
    }
}

async function main() {
    try {
        const questions = await readJson(QUESTIONS_FILE, []);

        if (questions.length === 0) {
            console.log("No questions found!");
            return;
        }

        let score = 0;
        let streak = 0;

        console.log("\nWelcome to the Node.js Quiz!\n");

        const selectedQuestions = shuffle(questions).slice(0, 5);

        for (let i = 0; i < selectedQuestions.length; i++) {
            const question = selectedQuestions[i];

            console.log(`\nQuestion ${i + 1}: ${question.q}`);

            question.options.forEach((option, index) => {
                console.log(`${index + 1}. ${option}`);
            });

            let result;
            let seconds;

            const start = performance.now();

            while (true) {
                const answer = await rl.question("Your answer (1-3): ");

                seconds = (performance.now() - start) / 1000;

                result = check(question, answer);

                if (result !== "invalid") {
                    break;
                }

                console.log("Invalid answer. Please enter 1, 2, or 3.");
            }

            if (result === "right") {
                streak++;

                const earned = points(result, seconds, streak);

                score += earned;

                console.log(`Correct! +${earned} points`);
            } else {
                streak = 0;
                console.log("Wrong answer!");
            }
        }

        console.log(`\nYour final score: ${score}`);

        const name = await rl.question("Enter your name: ");

        const highScores = await readJson(SCORES_FILE, []);

        const rank = rankOf(
            score,
            highScores.map(item => item.score)
        );

        console.log(`Your rank: ${rank}`);

        highScores.push({
            name,
            score
        });

        highScores.sort((a, b) => b.score - a.score);

        await writeFile(
            SCORES_FILE,
            JSON.stringify(highScores.slice(0, 10), null, 2)
        );

        console.log("\nHigh scores saved successfully!");

    } finally {
        rl.close();
    }
}

main().catch(error => {
    console.error("Quiz error:", error.message);
    process.exitCode = 1;
});