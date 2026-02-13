import { useEffect } from 'react'
import { useAppDispatch } from '../store/hooks'
import { fetchUsers } from '../features/users/usersSlice'
import TodoList from '../features/todos/TodoList'
import styles from './App.module.css'

function App() {
  const dispatch = useAppDispatch()

  useEffect(() => {
    dispatch(fetchUsers())
  }, [dispatch])

  return (
    <div className={styles.app}>
      <h1 className={styles.header}>Todo List</h1>
      <TodoList />
      <footer className={styles.footer}>
        <a className={styles.footerLink} href="https://example.org" target="_blank" rel="noopener noreferrer">
          All rights reserved
        </a>
      </footer>
    </div>
  )
}

export default App
