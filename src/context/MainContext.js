import React from "react";

const MainContext = React.createContext({
  tasks: [],
  addTask: () => {},
  deleteTask: () => {},
  searchTaskInput: "",
  isModalOpen: false,
  status: "To do",
  changeStatus: () => {},
  selectedTask: {},
  showSelectedTask: false,
  updateTaskStatus: (id, newStatus) => {},
});

export default MainContext;
