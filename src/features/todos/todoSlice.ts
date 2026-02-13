import { createSlice, createEntityAdapter, nanoid, type PayloadAction } from '@reduxjs/toolkit'
import type { Todo } from '../../types'

const todosAdapter = createEntityAdapter<Todo>()

const todoSlice = createSlice({
  name: 'todos',
  initialState: todosAdapter.getInitialState(),
  reducers: {
    addTodo: {
      reducer: todosAdapter.addOne,
      prepare: (title: string) => ({ payload: { id: nanoid(), title, isDone: false } }),
    },
    removeTodo: todosAdapter.removeOne,
    updateTodo(state, action: PayloadAction<{ id: string; changes: Partial<Todo> }>) {
      todosAdapter.updateOne(state, action.payload)
    },
  },
})

export const { addTodo, removeTodo, updateTodo } = todoSlice.actions

export const { selectAll: selectAllTodos } = todosAdapter.getSelectors()

export default todoSlice.reducer
