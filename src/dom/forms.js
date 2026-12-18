export const setupTodoForm = (onSubmit) => {
  const form = document.querySelector("#todo-form");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);

    onSubmit({
      title: String(data.get("title") ?? "").trim(),
      description: String(data.get("description") ?? "").trim(),
      dueDate: String(data.get("dueDate") ?? "").trim() || null,
      priority: String(data.get("priority") ?? "medium").trim(),
    });

    form.reset();
  });
};

export const setupProjectForm = (onSubmit) => {
    const form = document.querySelector("#project-form");

    form.addEventListener("submit", (event) => {
      event.preventDefault();

      const data = new FormData(form);

      onSubmit(String(data.get("name") ?? "").trim());

      form.reset();
    });
};

export const renderProjectError = (message) => {
  const error = document.querySelector("#project-error");
  error.textContent = message;
};

export const renderFormError = (message) => {
  const error = document.querySelector("#form-error");
  error.textContent = message;
};