
export function createProject(name) {
  const cleanName = typeof name === "string" ? name.trim() : "";

  if (cleanName === "") {
    throw new Error("A project needs a name.");
  }

  return {
    id: crypto.randomUUID(),
    name: cleanName,
    todos: [],
  };
}

export const addTodo = (project, todo) => { 
    project.todos.push(todo);
 };


export const getTodos = (project) => project.todos;

export const findTodoById = (project, todoId) => {
    return project.todos.find((todo) => todo.id === todoId);
};

export const deleteTodo = (project, todoId) => {
  const index = project.todos.findIndex((todo) => todo.id === todoId);

  if (index === -1) {
    return;
  }

  project.todos.splice(index, 1);
};

export const sortTodos = (todos) => {
  return [...todos].sort((a, b) => {
    if (a.isComplete !== b.isComplete) {
      return Number(a.isComplete) - Number(b.isComplete);
    }

    if (!a.dueDate && !b.dueDate) return 0;
    if (!a.dueDate) return 1;
    if (!b.dueDate) return -1;

    return new Date(a.dueDate) - new Date(b.dueDate);
  });
};