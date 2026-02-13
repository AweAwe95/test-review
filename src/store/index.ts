import { configureStore } from '@reduxjs/toolkit'
import todoSlice from '../features/todos/todoSlice'
import usersSlice from '../features/users/usersSlice'

const store = configureStore({
  reducer: {
    todos: todoSlice,
    users: usersSlice,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store
