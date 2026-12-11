
function divide(a, b) {
    if (b === 0) {
        throw new Error("Cannot divide by zero");
    }
    return a / b;
}

try {
    console.log(divide(10, 2));
    console.log(divide(10, 2
    ));
    console.log("never runs");
}
 catch (err) {
    console.log("Error:", err.message);
} finally {
    console.log("Done");
}

//10/0
