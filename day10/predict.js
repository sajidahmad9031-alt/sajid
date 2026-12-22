const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function work(name, ms) {
    await sleep(ms);
    console.log(name);
    return name.toUpperCase();
}

console.log("1");

const slow = work("2", 60);
const fast = work("3", 20);

console.log("4");

console.log(await slow);
console.log(await fast);

const all = await Promise.all([
    work("5", 40),
    work("6", 10)
]);

console.log(all);

const some = await Promise.allSettled([
    work("7", 10),
    Promise.reject(new Error("8"))
]);

console.log(some.map((r) => r.status));