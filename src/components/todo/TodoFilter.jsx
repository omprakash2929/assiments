import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { setFilter } from '../../redux/todoSlice';

const TodoFilter = () => {
  const dispatch = useDispatch()
  const filter = useSelector((state) => state.todos.filter || '') 

  return (
    <div className="filter-input">
      <span className="filter-icon icon icon-search"></span>
      <input
        type="text"
        className="form-control"
        placeholder="Filter tasks by name..."
        value={filter}
        onChange={(e) => dispatch(setFilter(e.target.value))}
      />
    </div>
  )
}

export default TodoFilter
