export const createTodo = ({
  title,
  description = "",
  dueDate = null,
  priority = "medium",
} = {}) => {
  const cleanTitle = typeof title === "string" ? title.trim() : ""; //If the type of title is a string, 
  // then cleanTitle is title with surrounding spaces removed. Otherwise, cleanTitle is an empty string.

  if (cleanTitle === "") {
    throw new Error("A todo needs a title.");
  }

  return {
    id: crypto.randomUUID(),
    title: cleanTitle,
    description,
    dueDate,
    priority,
    isComplete: false,
  };
};

export const toggleComplete = (todo) => {
  todo.isComplete = !todo.isComplete;
};