// js/main.js
import { fetchTodos } from "./api.js";
import {
  showLoading,
  showError,
  showEmpty,
  clearStatus,
  showFormMessage,
  clearFormMessage,
  renderTasks,
  renderCounter,
  getInputValue,
  clearInput,
} from "./ui.js";

/* ---------- In-memory state ---------- */
let tasks = [];
let nextId = 1000; // local ids for newly added tasks

/* ---------- Handlers passed to ui ---------- */
const handlers = {
  onToggle(id) {
    const task = tasks.find((t) => t.id === id);
    if (!task) return;
    task.completed = !task.completed;
    refresh();
  },
  onDelete(id) {
    tasks = tasks.filter((t) => t.id !== id);
    refresh();
  },
};

/* ---------- Central redraw ---------- */
function refresh() {
  if (tasks.length === 0) {
    showEmpty();
    renderCounter(tasks);
    renderTasks(tasks, handlers);
    return;
  }
  clearStatus();
  renderTasks(tasks, handlers);
  renderCounter(tasks);
}

/* ---------- Form: add task ---------- */
const form = document.getElementById("task-form");
form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = getInputValue();

  if (title === "") {
    showFormMessage("Please enter a task title.");
    return;
  }

  clearFormMessage();

  tasks.push({
    id: nextId++,
    title,
    completed: false,
  });

  clearInput();
  refresh();
});

/* ---------- Boot ---------- */
async function init() {
  showLoading();
  try {
    tasks = await fetchTodos();
    if (tasks.length === 0) {
      showEmpty();
    } else {
      clearStatus();
    }
    renderTasks(tasks, handlers);
    renderCounter(tasks);
  } catch (err) {
    showError(err.message || "Something went wrong.");
  }
}

init();