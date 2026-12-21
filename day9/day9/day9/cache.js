import { readFile, writeFile } from "node:fs/promises";
import { isFresh } from "../logic.js";

const CACHE_FILE = new URL("./cache.json", import.meta.url);

async function readCache() {
  try {
    const text = await readFile(CACHE_FILE, "utf8");
    return JSON.parse(text);
  } catch {
    return {};
  }
}

async function saveCache(cache) {
  await writeFile(
    CACHE_FILE,
    JSON.stringify(cache, null, 2),
    "utf8"
  );
}

export async function cached(key, minutes, load) {
  const cache = await readCache();

  if (isFresh(cache[key], minutes)) {
    return {
      data: cache[key].data,
      fromCache: true
    };
  }

  const data = await load();

  cache[key] = {
    data,
    savedAt: Date.now()
  };

  await saveCache(cache);

  return {
    data,
    fromCache: false
  };
}