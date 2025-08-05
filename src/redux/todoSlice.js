import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  todos: [],
  filter: "",
}

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const newTodo = {
        id: Date.now().toString(),
        text: action.payload,
        createdAt: new Date().toISOString(),
      }
      state.todos.unshift(newTodo)
    },
    deleteTodo: (state, action) => {
      state.todos = state.todos.filter((todo) => todo.id !== action.payload)
    },
    setFilter: (state, action) => {
      state.filter = action.payload
    },
    updateTodo: (state, action) => {
      const { id, text } = action.payload
      const todo = state.todos.find((todo) => todo.id === id)
      if (todo) {
        todo.text = text
      }
    },
  },
})

export const { addTodo, deleteTodo, setFilter, updateTodo } = todoSlice.actions
export default todoSlice.reducer
