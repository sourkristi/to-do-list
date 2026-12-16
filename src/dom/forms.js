export const setupTodoForm = (onSubmit) => {
  const form = document.querySelector("#todo-form");
  if (!form || typeof onSubmit !== "function") return;

  if (form.dataset.todoFormBound === "true") return;
  form.dataset.todoFormBound = "true";

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);
    const title = String(data.get("title") ?? "").trim();
    if (!title) return;

    const description = String(data.get("description") ?? "").trim();
    const dueDate = String(data.get("dueDate") ?? "").trim() || null;
    const priority = String(data.get("priority") ?? "normal").trim();

    onSubmit({
      title,
      description,
      dueDate,
      priority,
    });

    form.reset();
  });
};