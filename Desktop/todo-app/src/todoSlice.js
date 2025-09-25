import { createSlice } from '@reduxjs/toolkit'

const loadState = () => {
  try {
    const saved = localStorage.getItem('todos')
    return saved ? JSON.parse(saved) : []
  } catch {
    return []
  }
}

const saveState = (state) => {
  localStorage.setItem('todos', JSON.stringify(state))
}

const initialState = loadState()

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo: (state, action) => {
      const newTask = {
        id: Date.now(),
        title: action.payload.title,
        content: action.payload.content,
        status: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      state.push(newTask)
      saveState(state)
    },
    toggleStatus: (state, action) => {
      const task = state.find(t => t.id === action.payload)
      if (task) {
        task.status = !task.status
        task.updatedAt = new Date().toISOString()
      }
      saveState(state)
    },
    updateTodo: (state, action) => {
      const { id, title, content } = action.payload
      const task = state.find(t => t.id === id)
      if (task) {
        task.title = title
        task.content = content
        task.updatedAt = new Date().toISOString()
      }
      saveState(state)
    },
    deleteTodo: (state, action) => {
      const newState = state.filter(t => t.id !== action.payload)
      saveState(newState)
      return newState
    },
  },
})

export const { addTodo, toggleStatus, updateTodo, deleteTodo } = todoSlice.actions
export default todoSlice.reducer
