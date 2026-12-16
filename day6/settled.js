
const BASE_URL = "https://jsonplaceholder.typicode.com";

// Helper function to fetch JSON
async function getJson(path) {
  const res = await fetch(`${BASE_URL}/${path}`);

  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for /${path}`);
  }

  return await res.json();
}

async function checkRequests() {
  // Three API paths
  const paths = ["users/1", "posts/1", "users/999"];

  // Run all requests together
  const results = await Promise.allSettled(
    paths.map((p) => getJson(p))
  );

  // Print success or failure
  results.forEach((r, i) => {
    if (r.status === "fulfilled") {
      console.log(`OK /${paths[i]}`);
    } else {
      console.log(`FAIL /${paths[i]}: ${r.reason.message}`);
    }
  });
}

// Run the function
checkRequests();
