import MainContext from "../../context/MainContext";
import { IoCloseOutline } from "react-icons/io5";
import { useState } from "react";
import axios from "axios";
import "./index.css";

const CreateTaskModal = () => {
  const [taskTitle, setTaskTitle] = useState("");
  const [taskDescription, setTaskDescription] = useState("");
  const [taskDueDate, setTaskDueDate] = useState("");
  const [taskPriority, setTaskPriority] = useState("Low");
  const [taskStatus, setTaskStatus] = useState("To do");

  return (
    <MainContext.Consumer>
      {(value) => {
        const { isModalOpen, setIsModalOpen, setTasks } = value;

        const onAddTaskFormSubmit = async (event) => {
          event.preventDefault();

          const newTask = {
            title: taskTitle,
            description: taskDescription,
            dueDate: taskDueDate,
            priority: taskPriority,
            status: taskStatus,
          };

          try {
            const response = await axios.post(
              "http://localhost:3001/api/tasks",
              newTask
            );
            const insertedId = response.data.id;
            setTasks((prev) => [...prev, { id: insertedId, ...newTask }]);

            setTaskTitle("");
            setTaskDescription("");
            setTaskDueDate("");
            setTaskPriority("Low");
            setTaskStatus("To do");
            setIsModalOpen(false);
          } catch (error) {
            console.error("Error adding task:", error);
            alert("Failed to add task. Please try again.");
          }
        };

        return (
          isModalOpen && (
            <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 animate-fadeIn">
              <div className="bg-gradient-to-br from-white to-gray-50 rounded-2xl shadow-2xl w-[90%] sm:w-[70%] md:w-[50%] lg:w-[40%] p-8 relative border border-gray-200">
                <button
                  type="button"
                  className="absolute top-4 right-4 text-gray-500 hover:text-gray-800 transition"
                  onClick={() => setIsModalOpen(false)}
                >
                  <IoCloseOutline className="text-3xl" />
                </button>

                <h2 className="text-2xl font-bold text-center text-purple-700 mb-6">
                  Add a New Task
                </h2>

                <form
                  onSubmit={onAddTaskFormSubmit}
                  className="flex flex-col gap-5"
                >
                  <div>
                    <label
                      htmlFor="addTaskTitleInput"
                      className="block text-gray-700 font-medium mb-1"
                    >
                      Title
                    </label>
                    <input
                      type="text"
                      id="addTaskTitleInput"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400"
                      placeholder="Enter task title"
                      value={taskTitle}
                      onChange={(e) => setTaskTitle(e.target.value)}
                      required
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="addTaskStatusInput"
                      className="block text-gray-700 font-medium mb-1"
                    >
                      Status
                    </label>
                    <select
                      id="addTaskStatusInput"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400"
                      value={taskStatus}
                      onChange={(e) => setTaskStatus(e.target.value)}
                    >
                      <option value="To do">To do</option>
                      <option value="In Progress">In Progress</option>
                      <option value="Complete">Complete</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="addTaskDescriptionInput"
                      className="block text-gray-700 font-medium mb-1"
                    >
                      Description
                    </label>
                    <textarea
                      id="addTaskDescriptionInput"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400"
                      placeholder="Write task details..."
                      rows="3"
                      value={taskDescription}
                      onChange={(e) => setTaskDescription(e.target.value)}
                    ></textarea>
                  </div>

                  <div>
                    <label
                      htmlFor="addTaskDateInput"
                      className="block text-gray-700 font-medium mb-1"
                    >
                      Due Date
                    </label>
                    <input
                      type="date"
                      id="addTaskDateInput"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400"
                      value={taskDueDate}
                      onChange={(e) => setTaskDueDate(e.target.value)}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="addTaskPriorityInput"
                      className="block text-gray-700 font-medium mb-1"
                    >
                      Priority
                    </label>
                    <select
                      id="addTaskPriorityInput"
                      className="w-full border border-gray-300 rounded-lg px-3 py-2 text-gray-800 focus:outline-none focus:ring-2 focus:ring-purple-400"
                      value={taskPriority}
                      onChange={(e) => setTaskPriority(e.target.value)}
                    >
                      <option value="Low">Low</option>
                      <option value="Medium">Medium</option>
                      <option value="High">High</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    className="bg-purple-600 text-white font-semibold rounded-lg py-2 mt-3 hover:bg-purple-700 hover:shadow-md transition duration-300"
                  >
                    Add Task
                  </button>
                </form>
              </div>
            </div>
          )
        );
      }}
    </MainContext.Consumer>
  );
};

export default CreateTaskModal;
