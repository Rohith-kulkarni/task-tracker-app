import { useState, useEffect } from "react";
import axios from "axios";
import MainContext from "../../context/MainContext";
import CreateTaskModal from "../CreateTaskModal";
import NavBar from "../Navbar";
import Tasks from "../Tasks";
import TaskDetailedCard from "../TaskDetailedCard";

const Home = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTaskInput, setSearchTaskInput] = useState("");
  const [tasks, setTasks] = useState([]);
  const [taskStatus, setTaskStatus] = useState("To do");
  const url = "http://localhost:3001/api/tasks";
  const fetchTasks = async () => {
    const tasks = await axios.get(url);
    console.log(tasks);
    const response = tasks.data.map((each) => ({
      id: each.id,
      title: each.title,
      description: each.description,
      dueDate: each.due_date,
      priority: each.priority,
      status: each.status,
    }));
    setTasks(response);
  };

  const changeStatus = (id, status) => {
    setTasks((prev) => {
      prev.map((each) => (each.id === id ? { ...each, status: status } : each));
    });
  };
  const updateTaskStatus = (id, status) => {};

  useEffect(() => {
    console.log("useEffect triggered");
    fetchTasks();
  }, []);

  const [selectedTaskId, setSelectedTaskId] = useState(null);
  const [showSelectedTask, setShowSelectedTask] = useState(false);
  const currentTask = tasks.filter((task) => task.id === selectedTaskId);
  console.log("index", currentTask);
  return (
    <MainContext.Provider
      value={{
        tasks,
        searchTaskInput,
        setSearchTaskInput,
        setIsModalOpen,
        isModalOpen,
        setTasks,
        setTaskStatus,
        taskStatus,
        changeStatus,
        showSelectedTask,
        setShowSelectedTask,
        selectedTaskId,
        setSelectedTaskId,
        updateTaskStatus,
      }}
    >
      <div>
        <NavBar />
        <Tasks />
        <CreateTaskModal />
        <TaskDetailedCard currentTask={currentTask[0]} />
      </div>
    </MainContext.Provider>
  );
};

export default Home;
