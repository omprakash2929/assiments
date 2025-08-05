import TodoInput from "../components/todo/TodoInput"
import TodoList from "../components/todo/TodoList"
import TodoFilter from "../components/todo/TodoFilter"

const TodoPage = () => {
  return (
    <div className="page-container">
      <div className="page-content">
        <div className="page-header">
          <div className="page-header-icon todo">
            <span className="icon icon-check"></span>
          </div>
          <h1 className="page-title">To-Do Application</h1>
          <p className="page-subtitle">Manage your tasks with Redux state management</p>
        </div>

        <div className="content-card">
          <div className="card-header">
            <h3 className="card-header-title">Add New Task</h3>
            <p className="card-header-subtitle">Create a new task to add to your list</p>
          </div>
          <div className="card-body">
            <TodoInput />
          </div>
        </div>

        <div className="content-card">
          <div className="card-header">
            <h3 className="card-header-title">Your Tasks</h3>
            <p className="card-header-subtitle">Manage and organize your tasks</p>
          </div>
          <div className="card-body">
            <TodoFilter />
            <TodoList />
          </div>
        </div>
      </div>
    </div>
  )
}

export default TodoPage
