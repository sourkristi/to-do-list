export const createTodoStore = () => {
  return {
    projects: [],
  };
};


export const addProject = (store, project) => {
  store.projects.push(project);
};
