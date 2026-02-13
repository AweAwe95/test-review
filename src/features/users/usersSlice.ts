import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'

interface User {
  id: number
  name: string
}

interface UsersState {
  items: User[]
  status: 'idle' | 'loading' | 'failed'
}

const initialState: UsersState = {
  items: [],
  status: 'idle',
}

export const fetchUsers = createAsyncThunk('users/fetch', async () => {
  const res = await fetch('https://jsonplaceholder.typicode.com/users/')
  if (!res.ok) throw new Error(`Failed to fetch users: ${res.status}`)
  return (await res.json()) as User[]
})

const usersSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'idle'
        state.items = action.payload
      })
      .addCase(fetchUsers.rejected, (state) => {
        state.status = 'failed'
      })
  },
})

export default usersSlice.reducer
