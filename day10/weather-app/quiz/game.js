
export function check(question, typed) {
    const answer = Number(typed);

    if (
        typed.trim() === "" ||
        !Number.isInteger(answer) ||
        answer < 1 ||
        answer > question.options.length
    ) {
        return "invalid";
    }

    if (answer - 1 === question.answer) {
        return "right";
    }

    return "wrong";
}

export function points(result, seconds, streak) {
    if (result !== "right") {
        return 0;
    }

    let score = 10;

    if (seconds <= 5) {
        score += 5;
    }

    if (streak >= 3) {
        score *= 2;
    }

    return score;
}

export function rankOf(score, highScores) {
    const betterScores = highScores.filter(
        (highScore) => highScore > score
    );

    return betterScores.length + 1;
}
