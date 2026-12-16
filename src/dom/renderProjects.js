export const renderProjects = (projects, onSelect) => {
  const list = document.querySelector("#project-list");

  list.replaceChildren();

  projects.forEach((project) => {
    const item = document.createElement("li");
    item.textContent = project.name;

    item.addEventListener("click", () => {
      onSelect(project.id);
    });

    list.append(item);
  });
};


export const renderProjectTitle = (name) => {
  const title = document.querySelector("#project-title");
  title.textContent = name;
};
