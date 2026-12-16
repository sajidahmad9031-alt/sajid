
async function createPost() {
  try {
    // API URL
    const url = "https://jsonplaceholder.typicode.com/posts";

    // Send POST request
    const res = await fetch(url, {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        title: "Hello",
        body: "My first post",
        userId: 1
      })
    });

    // Check response
    if (!res.ok) {
      throw new Error(`HTTP Error: ${res.status}`);
    }

    // Convert response into JSON
    const data = await res.json();

    // Print result
    console.log(data);

  } catch (error) {
    console.log("Error:", error.message);
  }
}

createPost();
