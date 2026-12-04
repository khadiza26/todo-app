// js/ui.js

const listEl = document.getElementById("task-list");
const statusEl = document.getElementById("status-message");
const counterEl = document.getElementById("counter");
const formMessageEl = document.getElementById("form-message");

/* ---------- State messages ---------- */

export function showLoading() {
  statusEl.textContent = "Loading tasks…";
  statusEl.className = "status-message loading";
  listEl.innerHTML = "";
}

export function showError(message) {
  statusEl.textContent = message;
  statusEl.className = "status-message error";
  listEl.innerHTML = "";
}

export function showEmpty() {
  statusEl.textContent = "No tasks yet. Add one above!";
  statusEl.className = "status-message empty";
}

export function clearStatus() {
  statusEl.textContent = "";
  statusEl.className = "status-message";
}

/* ---------- Form message ---------- */

export function showFormMessage(message) {
  formMessageEl.textContent = message;
}

export function clearFormMessage() {
  formMessageEl.textContent = "";
}

/* ---------- Render list ---------- */

/**
 * Rebuilds the whole <ul> from the given tasks array.
 * Called after every change (add / complete / delete).
 */
export function renderTasks(tasks, handlers) {
  listEl.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = "task-item" + (task.completed ? " completed" : "");

    // Checkbox to toggle complete
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;
    checkbox.className = "task-checkbox";
    checkbox.addEventListener("change", () => handlers.onToggle(task.id));

    // Title
    const span = document.createElement("span");
    span.className = "task-title";
    span.textContent = task.title;

    // Delete button
    const delBtn = document.createElement("button");
    delBtn.type = "button";
    delBtn.className = "task-delete";
    delBtn.textContent = "✕";
    delBtn.setAttribute("aria-label", "Delete task");
    delBtn.addEventListener("click", () => handlers.onDelete(task.id));

    li.append(checkbox, span, delBtn);
    listEl.appendChild(li);
  });
}

/* ---------- Counter ---------- */

export function renderCounter(tasks) {
  const total = tasks.length;
  const done = tasks.filter((t) => t.completed).length;
  counterEl.textContent = `${done} of ${total} completed`;
}

/* ---------- Form helpers ---------- */

export function getInputValue() {
  return document.getElementById("task-input").value.trim();
}

export function clearInput() {
  document.getElementById("task-input").value = "";
}