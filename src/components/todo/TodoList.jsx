import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { deleteTodo,updateTodo } from '../../redux/todoSlice';
import { showToast } from '../../utils/toast';

const TodoList = () => {
  const dispatch = useDispatch()
  const { todos, filter } = useSelector((state) => state.todos)
  const [editingId, setEditingId] = useState(null)
  const [editText, setEditText] = useState("")

  const filteredTodos = todos.filter((todo) => todo.text.toLowerCase().includes(filter.toLowerCase()))

  const handleDelete = (id) => {
    dispatch(deleteTodo(id))
    showToast("Task deleted successfully!", "success")
  }

  const handleEdit = (id, currentText) => {
    setEditingId(id)
    setEditText(currentText)
  }

  const handleUpdate = (id) => {
    if (editText.trim()) {
      dispatch(updateTodo({ id, text: editText.trim() }))
      setEditingId(null)
      setEditText("")
      showToast("Task updated successfully!", "success")
    }
  }

  const handleCancelEdit = () => {
    setEditingId(null)
    setEditText("")
  }

  if (filteredTodos.length === 0) {
    return (
      <div className="empty-state">
        <div className="state-icon empty">
          <span className="icon icon-check"></span>
        </div>
        <h4 className="state-title">No tasks found</h4>
        <p className="state-description">{filter ? "No tasks match your search." : "No tasks yet. Add one above!"}</p>
      </div>
    )
  }

  return (
    <div className="todo-list">
      {filteredTodos.map((todo) => (
        <div key={todo.id} className="todo-item">
          <div className="todo-content">
            <div className="todo-text">
              {editingId === todo.id ? (
                <div className="edit-form">
                  <input
                    type="text"
                    className="form-control"
                    value={editText}
                    onChange={(e) => setEditText(e.target.value)}
                    autoFocus
                    onKeyDown={(e) => {
                      if (e.key === "Enter") {
                        handleUpdate(todo.id)
                      } else if (e.key === "Escape") {
                        handleCancelEdit()
                      }
                    }}
                  />
                  <div className="edit-actions">
                    <button
                      className="btn btn-success btn-sm"
                      onClick={() => handleUpdate(todo.id)}
                      disabled={!editText.trim()}
                    >
                      <span className="icon icon-save"></span>
                      Save
                    </button>
                    <button className="btn btn-outline btn-sm" onClick={handleCancelEdit}>
                      <span className="icon icon-cancel"></span>
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="todo-title">{todo.text}</div>
                  <div className="todo-date">
                    <span className="icon icon-calendar"></span>
                    {new Date(todo.createdAt).toLocaleDateString()}
                  </div>
                </>
              )}
            </div>

            {editingId !== todo.id && (
              <div className="todo-actions">
                <button
                  className="btn btn-outline btn-icon"
                  onClick={() => handleEdit(todo.id, todo.text)}
                  title="Edit task"
                >
                  <span className="icon icon-edit"></span>
                </button>
                <button
                  className="btn btn-outline btn-icon"
                  onClick={() => handleDelete(todo.id)}
                  title="Delete task"
                  style={{ color: "#dc3545", borderColor: "#dc3545" }}
                >
                  <span className="icon icon-trash"></span>
                </button>
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

export default TodoList