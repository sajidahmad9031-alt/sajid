// Suspicion: City requests are running one by one.
// Use Promise.all() to run them together.

const cities = [
    { name: "Pune", sales: 5000 },
    { name: "Delhi", sales: 4200 },
    { name: "Mumbai", sales: 6100 },
    { name: "Shimla", sales: 3800 },
    { name: "Goa", sales: 5900 },
    { name: "Chennai", sales: 6000 }
];

async function getSales(city) {
    await new Promise((resolve) => setTimeout(resolve, 400));
    return city.sales;
}

async function makeReport() {
    console.time("report");

    const results = await Promise.all(
        cities.map((city) => getSales(city))
    );

    const total = results.reduce((sum, sales) => sum + sales, 0);

    console.log("Total sales:", total);
    console.timeEnd("report");
}

makeReport();