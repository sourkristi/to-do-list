import { createProject, getTodos, addTodo, findTodoById, deleteTodo, sortTodos } from "./modules/Project.js";
import { createTodoStore, addProject, getProjects, findProjectById, deleteProject } from "./modules/TodoStore.js";
import { createTodo, toggleComplete } from "./modules/Todo.js";
import { renderProjects, renderProjectTitle } from "./dom/renderProjects.js";
import { renderTodos } from "./dom/renderTodos.js";
import { setupTodoForm, renderFormError, setupProjectForm, renderProjectError } from "./dom/forms.js";
import "./styles.css";
import { saveStore, loadStore } from "./modules/storage.js";

const store = loadStore() ?? createTodoStore();

if (getProjects(store).length === 0) {
  addProject(store, createProject("Inbox"));
}

let selectedProject = getProjects(store)[0];

const handleSelectProject = (projectId) => {
  const project = findProjectById(store, projectId);

  if (!project) return;

  selectedProject = project;
  renderApp();
};

const handleAddProject = (name) => {
  try {
    const project = createProject(name);
    addProject(store, project);
    renderProjectError("");
    update();
  } catch (error) {
    renderProjectError(error.message);
  }
};

const handleAddTodo = (todoData) => {
  try {
    const todo = createTodo(todoData);
    addTodo(selectedProject, todo);
    renderFormError("");
    update();
  } catch (error) {
    renderFormError(error.message);
  }
};

const handleToggleTodo = (todoId) => {
  const todo = findTodoById(selectedProject, todoId);

  if (!todo) return;

  toggleComplete(todo);
  update();
};

const handleDeleteTodo = (todoId) => {
  deleteTodo(selectedProject, todoId);
  update();
};

const handleDeleteProject = (projectId) => {
  deleteProject(store, projectId);

  if (selectedProject.id === projectId) {
    selectedProject = getProjects(store)[0];
  }

  update();
};

const renderApp = () => {
  renderProjects(
    getProjects(store),
    selectedProject.id,
    handleSelectProject,
    handleDeleteProject,
  );
  renderProjectTitle(selectedProject.name);
  renderTodos(sortTodos(getTodos(selectedProject)), handleToggleTodo, handleDeleteTodo);
};

const update = () => {
  saveStore(store);
  renderApp();
};

renderApp();
setupTodoForm(handleAddTodo);
setupProjectForm(handleAddProject);