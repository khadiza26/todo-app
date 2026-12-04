# To-Do Application (CSE-2340)

A simple to-do application built with HTML, CSS, and plain JavaScript using ES modules. It fetches sample tasks from a public API and allows users to add, complete, and delete tasks. Changes are kept in memory only; refreshing the page reloads the initial data.

## API Used
`https://jsonplaceholder.typicode.com/todos?_limit=10`

## JS File Responsibilities
- **js/api.js** — Responsible only for talking to the API. Fetches todos and returns clean objects `{ id, title, completed }`. It does not touch the DOM.
- **js/ui.js** — Responsible only for building and updating the HTML. Renders the task list, counter, and status messages. It does not call `fetch`.
- **js/main.js** — The only file that connects the other two. Holds the in-memory `tasks` array and links user actions (add/complete/delete) to UI updates.

## How to Run
1. Open the folder in VS Code.
2. Right-click `index.html` and select **Open with Live Server**.
3. Open `http://127.0.0.1:5500` in your browser. (ES modules require an HTTP server, not `file://`).