
// Suspicion: getPrice() is async and returns Promises.
// We must await the prices before adding them.

async function getPrice(item) {
    const prices = {
        tea: 10,
        samosa: 20
    };

    return prices[item];
}

async function main() {
    const tea = await getPrice("tea");
    const samosa1 = await getPrice("samosa");
    const samosa2 = await getPrice("samosa");

    const total = tea + samosa1 + samosa2;

    console.log("Total:", total);
}

main();
