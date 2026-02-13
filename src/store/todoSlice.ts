import { createSlice, type PayloadAction } from '@reduxjs/toolkit'
import type { Todo } from '../types'

interface TodoState {
  items: Todo[]
}

const initialState: TodoState = {
  items: [],
}

const todoSlice = createSlice({
  name: 'todos',
  initialState,
  reducers: {
    addTodo(state, action: PayloadAction<Todo>) {
      state.items.push(action.payload)
    },
    removeTodo(state, action: PayloadAction<number>) {
      state.items.splice(action.payload, 1)
    },
    updateTodo(state, action: PayloadAction<{ index: number; changes: Partial<Todo> }>) {
      const { index, changes } = action.payload
      Object.assign(state.items[index], changes)
    },
  },
})

export const { addTodo, removeTodo, updateTodo } = todoSlice.actions
export default todoSlice.reducer
