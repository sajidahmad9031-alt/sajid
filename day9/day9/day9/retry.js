function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export async function retry(
  job,
  { tries = 3, waitMs = 500 } = {}
) {
  for (let attempt = 1; attempt <= tries; attempt++) {
    try {
      return await job(attempt);
    } catch (err) {
      if (attempt === tries) {
        throw err;
      }

      const delay = waitMs * 2 ** (attempt - 1);

      await sleep(delay);
    }
  }
}