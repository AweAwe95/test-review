import { configureStore } from '@reduxjs/toolkit'
import todoSlice from './todoSlice'
import usersSlice from './usersSlice'

const store = configureStore({
  reducer: {
    todos: todoSlice,
    users: usersSlice,
  },
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch

export default store
