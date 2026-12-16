
const BASE_URL = "https://jsonplaceholder.typicode.com";

// Helper function to fetch JSON
async function getJson(path) {
  const res = await fetch(`${BASE_URL}/${path}`);

  if (!res.ok) {
    throw new Error(`HTTP Error: ${res.status}`);
  }

  return await res.json();
}

async function speedTest() {
  try {
    // 1. Fetch one by one
    console.time("one by one");

    const users1 = await getJson("users");
    const posts1 = await getJson("posts");
    const comments1 = await getJson("comments");

    console.timeEnd("one by one");

    // 2. Fetch together using Promise.all
    console.time("together");

    const [users, posts, comments] = await Promise.all([
      getJson("users"),
      getJson("posts"),
      getJson("comments"),
    ]);

    console.timeEnd("together");

    // 3. Print counts
    console.log(
      `users: ${users.length}, posts: ${posts.length}, comments: ${comments.length}`
    );

  } catch (error) {
    console.log("Error:", error.message);
  }
}

speedTest();
