
const url = "https://jsonplaceholder.typicode.com/todos/1";

async function fetchTodo() {
  try {
    const response = await fetch(url);

    if (!response.ok) {
  throw new Error(`HTTP error: ${response.status}`);
}

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const todo = await response.json();

    console.log("Todo information:");
    console.log(todo);

  } catch (error) {
    console.log("Error:", error.message);
  }
}

fetchTodo();
