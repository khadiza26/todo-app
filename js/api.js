// js/api.js
const API_URL = "https://jsonplaceholder.typicode.com/todos?_limit=10";

/**
 * Fetches the initial list of todos from the API.
 * Returns an array of { id, title, completed } objects.
 * Throws an Error with a readable message on failure.
 */
export async function fetchTodos() {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Could not load tasks. Please try again.");
  }

  const data = await response.json();

  // Normalise: keep only the fields we need
  return data.map((item) => ({
    id: item.id,
    title: item.title,
    completed: item.completed,
  }));
}