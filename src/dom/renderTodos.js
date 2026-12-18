import { formatDueDate, getDueStatus } from "../modules/dateUtils.js";

const STATUS_NONE = "none";

export const renderTodos = (todos, onToggle, onDelete) => {
  const list = document.querySelector("#todo-list");

  list.replaceChildren();

  todos.forEach((todo) => {
    const item = document.createElement("li");

    const priority = todo.priority ? String(todo.priority).toLowerCase() : "medium";
    item.classList.add("todo-item", `priority-${priority}`);

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = todo.isComplete;
    checkbox.setAttribute("aria-label", `Toggle ${todo.title}`);
    checkbox.addEventListener("change", () => {
      onToggle(todo.id);
    });
    item.append(checkbox);

    const titleSpan = document.createElement("span");
    titleSpan.textContent = todo.title;
    item.append(titleSpan);

    const dueText = formatDueDate(todo.dueDate);
    if (dueText !== "") {
      const dueSpan = document.createElement("span");
      dueSpan.textContent = ` - ${dueText}`;
      item.append(dueSpan);
    }

    const status = todo.isComplete ? STATUS_NONE : getDueStatus(todo.dueDate);
    if (status !== STATUS_NONE) {
      item.classList.add(status);
    }

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.addEventListener("click", () => {
      onDelete(todo.id);
    });
    item.append(deleteButton);

    if (todo.description !== "") {
      const description = document.createElement("p");
      description.textContent = todo.description;
      description.classList.add("todo-description", "hidden");
      item.append(description);

      titleSpan.classList.add("clickable");
      titleSpan.addEventListener("click", () => {
        description.classList.toggle("hidden");
      });
    }

    list.append(item);
  });
};