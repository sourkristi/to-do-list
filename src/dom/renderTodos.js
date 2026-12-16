export const renderTodos = (todos) => {
  const list = document.querySelector("#todo-list");

  list.replaceChildren();

  todos.forEach((todo) => {
    const item = document.createElement("li");
    item.textContent = todo.title;
    list.append(item);
  });
};