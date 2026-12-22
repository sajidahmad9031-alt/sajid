import express from "express";
import cors from "cors";
import { readConfig } from "../config.js";
import { getWeather } from "./api.js";
import { cached } from "./cache.js";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

app.get("/api/weather", async (req, res) => {
  const city = (req.query.city || "").trim();
  if (!city) {
    return res.status(400).json({ error: "City is required" });
  }

  try {
    const config = readConfig(process.env);
    const units = req.query.units || config.units || "celsius";
    const key = `${city.toLowerCase()}-${units}`;

    const result = await cached(key, config.cacheMinutes, () =>
      getWeather(city, units)
    );

    const d = result.data;
    res.json({
      city: d.city,
      country: d.country,
      temperature: d.temp,
      windSpeed: d.wind,
      sky: d.sky,
      humidity: "--",
      fromCache: result.fromCache,
    });
  } catch (err) {
    res.status(500).json({ error: err.message || "Failed to fetch weather" });
  }
});

app.listen(PORT, () => {
  console.log(`Weather API listening on http://localhost:${PORT}`);
});