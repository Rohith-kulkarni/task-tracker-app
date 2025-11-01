import MainContext from "../../context/MainContext";
import BasicPie from "../Chart";
import TaskItem from "../TaskItem";

const Tasks = () => {
  return (
    <MainContext.Consumer>
      {(value) => {
        const { tasks } = value;

        const todoTasks = tasks.filter((task) => task.status === "To do");
        const inProgressTasks = tasks.filter(
          (task) => task.status === "In Progress"
        );
        const completeTasks = tasks.filter(
          (task) => task.status === "Complete"
        );

        const countPriority = (taskList, priority) =>
          taskList.filter((task) => task.priority === priority).length;

        const getPieData = (taskList) => [
          { id: 0, value: countPriority(taskList, "Low"), label: "Low" },
          { id: 1, value: countPriority(taskList, "Medium"), label: "Medium" },
          { id: 2, value: countPriority(taskList, "High"), label: "High" },
        ];

        return (
          <div className="flex flex-col lg:flex-row justify-between gap-6 m-6 overflow-hidden">
            {/* --- To Do --- */}
            <div className="flex flex-col w-full lg:w-1/3 bg-gradient-to-br from-purple-100 to-purple-200 rounded-2xl shadow-lg p-5 hover:shadow-2xl transition-all duration-300">
              <h1 className="text-center text-xl font-bold text-purple-700 mb-3 border-b border-purple-400 pb-2">
                To Do
              </h1>
              <div className="mb-3">
                <BasicPie pieDetails={getPieData(todoTasks)} />
              </div>
              <div className="w-full flex flex-col max-h-[500px] overflow-y-auto scrollbar-thin scrollbar-thumb-purple-400 scrollbar-track-purple-100">
                {todoTasks.length > 0 ? (
                  todoTasks.map((task) => (
                    <TaskItem key={task.id} taskDetails={task} />
                  ))
                ) : (
                  <p className="text-center text-gray-500 italic py-4">
                    No tasks yet
                  </p>
                )}
              </div>
            </div>

            {/* --- In Progress --- */}
            <div className="flex flex-col w-full lg:w-1/3 bg-gradient-to-br from-blue-100 to-blue-200 rounded-2xl shadow-lg p-5 hover:shadow-2xl transition-all duration-300">
              <h1 className="text-center text-xl font-bold text-blue-700 mb-3 border-b border-blue-400 pb-2">
                In Progress
              </h1>
              <div className="mb-3">
                <BasicPie pieDetails={getPieData(inProgressTasks)} />
              </div>
              <div className="w-full flex flex-col max-h-[500px] overflow-y-auto scrollbar-thin scrollbar-thumb-blue-400 scrollbar-track-blue-100">
                {inProgressTasks.length > 0 ? (
                  inProgressTasks.map((task) => (
                    <TaskItem key={task.id} taskDetails={task} />
                  ))
                ) : (
                  <p className="text-center text-gray-500 italic py-4">
                    No tasks yet
                  </p>
                )}
              </div>
            </div>

            {/* --- Complete --- */}
            <div className="flex flex-col w-full lg:w-1/3 bg-gradient-to-br from-green-100 to-green-200 rounded-2xl shadow-lg p-5 hover:shadow-2xl transition-all duration-300">
              <h1 className="text-center text-xl font-bold text-green-700 mb-3 border-b border-green-400 pb-2">
                Complete
              </h1>
              <div className="mb-3">
                <BasicPie pieDetails={getPieData(completeTasks)} />
              </div>
              <div className="w-full flex flex-col max-h-[500px] overflow-y-auto scrollbar-thin scrollbar-thumb-green-400 scrollbar-track-green-100">
                {completeTasks.length > 0 ? (
                  completeTasks.map((task) => (
                    <TaskItem key={task.id} taskDetails={task} />
                  ))
                ) : (
                  <p className="text-center text-gray-500 italic py-4">
                    No tasks yet
                  </p>
                )}
              </div>
            </div>
          </div>
        );
      }}
    </MainContext.Consumer>
  );
};

export default Tasks;
