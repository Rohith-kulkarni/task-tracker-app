import { useState, useEffect, useContext } from "react";
import axios from "axios";
import MainContext from "../../context/MainContext";

const TaskDetailedCard = ({ currentTask }) => {
  const {
    showSelectedTask,
    selectedTaskId,
    setShowSelectedTask,
    tasks,
    setTasks,
  } = useContext(MainContext);

  const selectedTask = tasks.find((task) => task.id === selectedTaskId);

  const [currentStatus, setCurrentStatus] = useState(
    selectedTask?.status || ""
  );

  useEffect(() => {
    if (selectedTask) setCurrentStatus(selectedTask.status);
  }, [selectedTask]);

  if (!showSelectedTask || !selectedTask) return null;

  const onTaskChangesSave = async () => {
    try {
      const updatedTask = {
        ...selectedTask,
        status: currentStatus,
      };

      const url = `http://localhost:3001/api/tasks/${selectedTask.id}`;
      await axios.patch(url, updatedTask);

      setTasks((prev) =>
        prev.map((task) =>
          task.id === selectedTask.id
            ? { ...task, status: currentStatus }
            : task
        )
      );

      setShowSelectedTask(false);
    } catch (err) {
      console.error("Error updating task:", err);
    }
  };

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black/50 backdrop-blur-sm z-50 transition-all duration-300">
      <div className="bg-gradient-to-br from-white/90 to-gray-100/80 rounded-2xl shadow-2xl p-8 w-[90%] sm:w-[70%] md:w-[50%] lg:w-[35%] border border-gray-200 animate-fadeIn">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 text-center border-b pb-3">
          {selectedTask.title}
        </h2>

        <div className="space-y-4">
          {/* Status */}
          <div>
            <label className="block mb-1 text-gray-700 font-medium">
              Status
            </label>
            <select
              value={currentStatus}
              onChange={(e) => setCurrentStatus(e.target.value)}
              className="border border-gray-300 rounded-lg p-2.5 w-full focus:ring-2 focus:ring-blue-400 focus:outline-none"
            >
              <option value="To do">To do</option>
              <option value="In Progress">In Progress</option>
              <option value="Complete">Complete</option>
            </select>
          </div>

          {/* Priority */}
          <div className="flex justify-between">
            <p className="text-gray-700 font-medium">
              Priority:{" "}
              <span
                className={`font-semibold px-2 py-1 rounded ${
                  selectedTask.priority === "High"
                    ? "bg-red-100 text-red-600"
                    : selectedTask.priority === "Medium"
                    ? "bg-yellow-100 text-yellow-600"
                    : "bg-green-100 text-green-600"
                }`}
              >
                {selectedTask.priority}
              </span>
            </p>
            <p className="text-gray-500 italic">
              Due: {selectedTask.dueDate || "No date"}
            </p>
          </div>

          {/* Description */}
          <div className="bg-white rounded-lg p-3 border border-gray-200 shadow-inner">
            <p className="text-gray-700">{selectedTask.description}</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="flex justify-end gap-3 mt-6">
          <button
            className="px-4 py-2 bg-gray-300 text-gray-800 rounded-lg font-medium hover:bg-gray-400 transition-all duration-200"
            onClick={() => setShowSelectedTask(false)}
          >
            Close
          </button>
          <button
            className="px-4 py-2 bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 hover:shadow-lg transition-all duration-200"
            onClick={onTaskChangesSave}
          >
            Save Changes
          </button>
        </div>
      </div>
    </div>
  );
};

export default TaskDetailedCard;
