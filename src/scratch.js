import { createProject, addTodo } from "./modules/Project.js";
import { createTodo, toggleComplete } from "./modules/Todo.js";
import { getTodos } from "./modules/Project.js";
import { findTodoById } from "./modules/Project.js";
import { deleteTodo } from "./modules/Project.js";
import { createTodoStore, addProject, getProjects, findProjectById, deleteProject } from "./modules/TodoStore.js";
import { formatDueDate, getDueStatus } from "./modules/dateUtils.js";
import { addDays, format } from "date-fns";

const inbox = createProject("Inbox");
const work = createProject("Work");

const buyMilk = createTodo({ title: "Buy milk" });

const callMom = createTodo({
  title: "Call mom",
  description: "Ask about the weekend",
  dueDate: "2026-12-10",
  priority: "high",
});

// Test 2: two todos in one project
addTodo(inbox, buyMilk);
addTodo(inbox, callMom);
console.log("Test 2 - Inbox:", JSON.stringify(inbox, null, 2));

// Test 4: a second project stays separate
console.log("Test 4 - Work:", JSON.stringify(work, null, 2));

// Test 5: toggling the variable changes the copy inside the project
toggleComplete(buyMilk);
console.log("Test 5 - isComplete:", inbox.todos[0].isComplete);

// Test 8: an empty title should throw
try {
  createTodo({ title: "" });
} catch (error) {
  console.log("Test 8 -", error.message);
}

// test 9: getTodos

console.log("Test 4b - getTodos: ", getTodos(inbox));

// test 10: test find todo by id

console.log("Test 5b - find existing:", findTodoById(inbox, buyMilk.id));

// Test 6: deleteTodo
const errands = createProject("Errands");
const first = createTodo({ title: "First" });
const middle = createTodo({ title: "Middle" });
const last = createTodo({ title: "Last" });

addTodo(errands, first);
addTodo(errands, middle);
addTodo(errands, last);

// 6a: delete the middle one
deleteTodo(errands, middle.id);
console.log(
  "Test 6a - after deleting middle:",
  errands.todos.map((todo) => todo.title)
);

// 6b: delete an id that doesn't exist
deleteTodo(errands, "nope");
console.log(
  "Test 6b - after deleting 'nope':",
  errands.todos.map((todo) => todo.title)
);

// 6c: delete the same one again (already gone)
deleteTodo(errands, middle.id);
console.log(
  "Test 6c - after deleting middle twice:",
  errands.todos.map((todo) => todo.title)
);

// 6d: delete the first, then the last
deleteTodo(errands, first.id);
deleteTodo(errands, last.id);
console.log("Test 6d - after deleting all:", errands.todos);

const foundTodo = findTodoById(inbox, buyMilk.id);

if (foundTodo) {
  console.log("Found:", foundTodo.title);
} else {
  console.log("No todo found with that id.");
}

const store = createTodoStore();
console.log("Test 7a - empty store:", store);

const inboxProject = createProject("Inbox");
const workProject = createProject("Work");

addProject(store, inboxProject);
addProject(store, workProject);

console.log("Test 7b - store:", JSON.stringify(store, null, 2));

console.log(
  "Test 7c - getProjects:",
  getProjects(store).map((project) => project.name) //.map goes through an array, runs a function on each item, and gives back a new array with the results. The original array isn't changed.
);

const foundProject = findProjectById(store, inboxProject.id);
console.log("Test 7d - find existing:", foundProject?.name);

const missingProject = findProjectById(store, "nope");
console.log("Test 7e - find missing:", missingProject?.name);

const tempStore = createTodoStore();
const a = createProject("A");
const b = createProject("B");
const c = createProject("C");

addProject(tempStore, a);
addProject(tempStore, b);
addProject(tempStore, c);

deleteProject(tempStore, b.id);
console.log("Test 7f - after deleting B:", getProjects(tempStore).map((p) => p.name));

deleteProject(tempStore, "nope");
console.log("Test 7g - after deleting 'nope':", getProjects(tempStore).map((p) => p.name));

const dupStore = createTodoStore();
addProject(dupStore, createProject("Work"));

try {
  addProject(dupStore, createProject("work"));
} catch (error) {
  console.log("Test 7h -", error.message);
}

console.log("Test 7i:", getProjects(dupStore).map((p) => p.name));

console.log("Test 8a:", formatDueDate("2026-12-10"));
console.log("Test 8b:", JSON.stringify(formatDueDate(null)));
console.log("Test 8c:", JSON.stringify(formatDueDate("banana")));


const makeDate = (offset) => format(addDays(new Date(), offset), "yyyy-MM-dd");

console.log("Test 9a - yesterday:", getDueStatus(makeDate(-1)));
console.log("Test 9b - today:", getDueStatus(makeDate(0)));
console.log("Test 9c - in 2 days:", getDueStatus(makeDate(2)));
console.log("Test 9d - in 3 days:", getDueStatus(makeDate(3)));
console.log("Test 9e - null:", getDueStatus(null));
console.log("Test 9f - banana:", getDueStatus("banana"));