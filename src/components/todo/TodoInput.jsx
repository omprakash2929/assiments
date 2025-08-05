import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addTodo } from '../../redux/todoSlice';
import { showToast } from '../../utils/toast';

const TodoInput = () => {
  const [text, setText] = useState("")
  const dispatch = useDispatch()

  const handleSubmit = (e) => {
    e.preventDefault()
    if (text.trim()) {
      dispatch(addTodo(text.trim()))
      setText("")
      showToast("Task added successfully!", "success")
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="input-group">
        <input
          type="text"
          className="form-control"
          placeholder="Enter task..."
          value={text}
          onChange={(e) => setText(e.target.value)}
        />
        <button className="btn btn-secondary" type="submit" disabled={!text.trim()}>
          <span className="icon icon-plus"></span>
          Save Task
        </button>
      </div>
    </form>
  )
}

export default TodoInput