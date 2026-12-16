

export const createTodoStore = () => {
  return {
    projects: [],
  };
};


export const addProject = (store, project) => {
  const isDuplicate = store.projects.some(
    (existing) => existing.name.toLowerCase() === project.name.toLowerCase()
  );

  if (isDuplicate) {
    throw new Error(`A project named "${project.name}" already exists.`);
  }

  store.projects.push(project);
};

export const getProjects = (store) => store.projects;

export const findProjectById = (store, projectId) =>
  store.projects.find((project) => project.id === projectId);

export const deleteProject = (store, projectId) => {
  const index = store.projects.findIndex((project) => project.id === projectId);

  if (index === -1) {
    return;
  }

  store.projects.splice(index, 1);
};