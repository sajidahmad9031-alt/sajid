
import { readFile } from "node:fs/promises";

async function countCities() {
    try {
        const data = await readFile(
            new URL("./cache.json", import.meta.url),
            "utf8"
        );

        const cache = JSON.parse(data);

        console.log(
            "Cities in the cache:",
            Object.keys(cache).length
        );
    } catch (error) {
        if (error.code === "ENOENT") {
            console.log("Cities in the cache: 0");
        } else {
            console.error(error.message);
        }
    }
}

countCities();
