import pc from "picocolors";

import { readConfig } from "../../config.js";
import { getWeather } from "./api.js";
import { cached } from "./cache.js";
import { advice, rank } from "../logic.js";

async function main() {
  try {
    const config = readConfig(process.env);

    const cities = process.argv.slice(2);

    if (cities.length === 0) {
      cities.push(config.defaultCity);
    }

    const reports = [];

    for (const city of cities) {
      try {
        const key = `${city.toLowerCase()}-${config.units}`;

        const result = await cached(
          key,
          config.cacheMinutes,
          () => getWeather(city, config.units)
        );

        reports.push(result.data);

        if (result.fromCache) {
          console.log(pc.dim(`${city}: from cache`));
        }
      } catch (err) {
        console.error(pc.red(`${city}: ${err.message}`));
      }
    }

    if (reports.length === 0) {
      throw new Error("No weather reports available");
    }

    console.log("\n" + pc.bold("WEATHER COMPARISON"));
    console.log("-------------------------");

    const sorted = rank(reports);

    sorted.forEach((weather, index) => {
      console.log(
        `${index + 1}. ${weather.city}: ${weather.temp}° - ${weather.sky}`
      );

      console.log(`   Wind: ${weather.wind} km/h`);
      console.log(`   Tip: ${advice(weather)}`);
    });

  } catch (err) {
    console.error(pc.red(err.message));
    process.exitCode = 1;
  }
}

main();