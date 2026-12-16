
async function getUser() {
  try {
    // Fetch all users
    const res = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!res.ok) {
      throw new Error(`HTTP Error: ${res.status}`);
    }

    const users = await res.json();

    // Find user with ID 1
    for (const user of users) {
      if (user.id === 1) {
        console.log("Found:", user.name);
        break;
      }
    }

    // Check whether user 999 exists
    let found = false;

    for (const user of users) {
      if (user.id === 999) {
        console.log("Found:", user.name);
        found = true;
        break;
      }
    }

    if (!found) {
      throw new Error("User 999 not found");
    }

  } catch (error) {
    console.log("Error:", error.message);
  }

  // Fetch a website that does not exist
  try {
    await fetch("https://this-site-does-not-exist-12345.invalid/");
  } catch (error) {
    console.log("Network error:", error.message);
  }
}

getUser();
