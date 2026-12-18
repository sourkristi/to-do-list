export const renderProjects = (projects, selectedId, onSelect, onDelete) => {
  const list = document.querySelector("#project-list");

  list.replaceChildren();

  projects.forEach((project, index) => {
    const item = document.createElement("li");

    const nameSpan = document.createElement("span");
    nameSpan.textContent = project.name;
    item.append(nameSpan);

    if (project.id === selectedId) {
      item.classList.add("selected");
    }

    item.addEventListener("click", () => {
      onSelect(project.id);
    });

    if (index !== 0) {
      const deleteButton = document.createElement("button");
      deleteButton.textContent = "Delete";

      deleteButton.addEventListener("click", (event) => {
        event.stopPropagation();
        onDelete(project.id);
      });

      item.append(deleteButton);
    }

    list.append(item);
  });
};

export const renderProjectTitle = (name) => {
  const title = document.querySelector("#project-title");
  if (title) {
    title.textContent = name;
  }
};
