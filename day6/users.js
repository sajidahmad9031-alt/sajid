
async function getUsers() {
  try {
    // 1. Fetch data from API
    const res = await fetch("https://jsonplaceholder.typicode.com/users");

    // 2. Check response status
    if (!res.ok) {
      throw new Error(`HTTP Error: ${res.status}`);
    }

    // 3. Convert response into JSON
    const users = await res.json();

    // 4. Print user names and emails
    users.forEach((u, i) => {
      console.log(`${i + 1}. ${u.name} - ${u.email}`);
    });

  } catch (error) {
    console.log("Error:", error.message);
  }
}

// Call the function
getUsers();
