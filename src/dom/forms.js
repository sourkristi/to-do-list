export const setupTodoForm = (onSubmit) => {
  const form = document.querySelector("#todo-form");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const data = new FormData(form);

    onSubmit({
      title: data.get("title"),
      description: data.get("description"),
      dueDate: data.get("dueDate"),
      priority: data.get("priority")
    });

    form.reset();
  });
};