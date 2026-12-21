import { retry } from "./retry.js";
import { describe } from "../logic.js";
// Get JSON data from an API
async function getJson(base, params) {
  return retry(async () => {
    const url = new URL(base);

    for (const [key, value] of Object.entries(params)) {
      url.searchParams.set(key, value);
    }

    const res = await fetch(url, {
      signal: AbortSignal.timeout(5000)
    });

    if (!res.ok) {
      throw new Error(`API error: ${res.status}`);
    }

    return await res.json();
  });
}

// Find city details
export async function findCity(name) {
  const data = await getJson(
    "https://geocoding-api.open-meteo.com/v1/search",
    {
      name,
      count: 1
    }
  );

  const city = data.results?.[0];

  if (!city) {
    throw new Error(`City not found: ${name}`);
  }

  return city;
}

// Get live weather
export async function getWeather(name, units = "celsius") {
  if (!["celsius", "fahrenheit"].includes(units)) {
    throw new Error("Units must be celsius or fahrenheit");
  }

  const city = await findCity(name);

  const data = await getJson(
    "https://api.open-meteo.com/v1/forecast",
    {
      latitude: city.latitude,
      longitude: city.longitude,
      temperature_unit: units,
      current: "temperature_2m,wind_speed_10m,weather_code"
    }
  );

  return {
    city: city.name,
    country: city.country,
    temp: data.current.temperature_2m,
    wind: data.current.wind_speed_10m,
    sky: describe(data.current.weather_code)
  };
}
