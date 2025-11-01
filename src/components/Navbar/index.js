import MainContext from "../../context/MainContext";
import "./index.css";

const NavBar = () => {
  return (
    <MainContext.Consumer>
      {(value) => {
        const {
          searchTaskInput,
          setSearchTaskInput,
          setIsModalOpen,
          isModalOpen,
        } = value;

        return (
          <nav className="navbar-main-container">
            <div className="navbar-logo-container">
              <span className="bg-transparent text-rose-700 text-5xl  font-extrabold font-serif italic">
                Task manager
              </span>
            </div>
            <div className="navbar-search-container">
              <input
                type="search"
                value={searchTaskInput}
                onChange={(event) => setSearchTaskInput(event.target.value)}
                placeholder="Search tasks..."
                className="navbar-search-input-element"
              />

              <button
                type="button"
                className="add-new-task-button-nav text-emerald-950 bg-white ml-3"
                onClick={() => {
                  setIsModalOpen((prev) => !prev);
                  console.log("Modal open:", !isModalOpen);
                }}
              >
                Add New Task
              </button>
            </div>
          </nav>
        );
      }}
    </MainContext.Consumer>
  );
};

export default NavBar;
