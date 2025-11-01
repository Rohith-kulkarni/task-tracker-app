import MainContext from "../../context/MainContext";
import { FaTrash } from "react-icons/fa";

const TaskItem = (props) => {
  const { taskDetails } = props;
  const { title, priority, description, dueDate, id } = taskDetails;

  return (
    <MainContext.Consumer>
      {(value) => {
        const { setShowSelectedTask, setSelectedTaskId, setTasks } = value;

        const handleDeleteTask = async (e) => {
          e.stopPropagation();
          const confirmDelete = window.confirm(
            `Are you sure you want to delete "${title}"?`
          );
          if (!confirmDelete) return;

          try {
            await fetch(`http://localhost:3001/tasks/${id}`, {
              method: "DELETE",
            });

            setTasks((prev) => prev.filter((task) => task.id !== id));
          } catch (error) {
            console.error("Error deleting task:", error);
            alert("Failed to delete task. Try again.");
          }
        };

        const priorityColor =
          priority === "High"
            ? "border-red-500 bg-red-200"
            : priority === "Medium"
            ? "border-yellow-400 bg-yellow-100"
            : "border-green-500 bg-green-100";

        return (
          <div
            className={`flex flex-col w-full justify-start items-start rounded-lg m-2 p-4 shadow-md border-l-8 ${priorityColor} hover:shadow-lg hover:-translate-y-1 transition-all duration-200 cursor-pointer`}
            onClick={() => {
              setSelectedTaskId(id);
              setShowSelectedTask(true);
            }}
          >
            <div className="flex justify-between items-center w-full mb-2">
              <h3 className="text-lg font-semibold text-gray-800">{title}</h3>
              <button
                className="text-red-600 hover:text-red-800 transition-colors"
                onClick={handleDeleteTask}
                title="Delete Task"
              >
                <FaTrash size={16} />
              </button>
            </div>

            <p className="text-sm text-gray-700 mb-1">
              <strong>Priority:</strong> {priority}
            </p>
            <p className="text-sm text-gray-700 mb-1">
              <strong>Description:</strong> {description}
            </p>
            <p className="text-sm text-gray-600 italic">
              <strong>Due:</strong> {dueDate}
            </p>
            <p className="self-end">Click to edit</p>
          </div>
        );
      }}
    </MainContext.Consumer>
  );
};

export default TaskItem;
