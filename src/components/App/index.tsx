import { useEffect } from 'react'
import { useAppDispatch } from '../../store/hooks'
import { fetchUsers } from '../../store/usersSlice'
import MainApp from '../MainApp'
import './App.css'

function App() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])

  return (
    <div className="app">
      <h1 className="header">Todo List</h1>
      <MainApp />
      <footer className="footer">
        <a href="https://example.org" target="_blank" rel="noopener noreferrer">
          All rights reserved
        </a>
      </footer>
    </div>
  )
}

export default App
