import { createProject, addTodo } from "./modules/Project.js";
import { createTodo, toggleComplete } from "./modules/Todo.js";
import { getTodos } from "./modules/Project.js";
import { findTodoById } from "./modules/Project.js";
import { deleteTodo } from "./modules/Project.js";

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