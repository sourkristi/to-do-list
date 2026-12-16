import { createProject, getTodos, addTodo } from "./modules/Project.js";
import { createTodoStore, addProject, getProjects, findProjectById,} from "./modules/TodoStore.js";
import { createTodo } from "./modules/Todo.js";
import { renderProjects } from "./dom/renderProjects.js";
import { renderTodos } from "./dom/renderTodos.js";
import { renderProjectTitle } from "./dom/renderProjects.js";

const store = createTodoStore();

if (getProjects(store).length === 0) {
  addProject(store, createProject("Inbox"));
}

let selectedProject = getProjects(store)[0];

addTodo(selectedProject, createTodo({ title: "Buy milk" }));
addTodo(selectedProject, createTodo({ title: "Call mom" }));
addProject(store, createProject("Work"));

const handleSelectProject = (projectId) => {
  const project = findProjectById(store, projectId);

  if (!project) return;

  selectedProject = project;
  renderApp();
};

const renderApp = () => {
  renderProjects(getProjects(store), handleSelectProject);
  renderProjectTitle(selectedProject.name);
  renderTodos(getTodos(selectedProject));
};

renderApp();