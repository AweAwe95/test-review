import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { addTodo, updateTodo, removeTodo } from '../../store/todoSlice'
import InputNewTodo from '../InputNewTodo'
import UserSelect from '../UserSelect'
import styles from './MainApp.module.css'

function MainApp() {
  const dispatch = useAppDispatch()
  const todos = useAppSelector((state) => state.todos.items)
  const [todoTitle, setTodoTitle] = useState('')

  const allDone = todos.length > 0 && todos.every((t) => t.isDone)

  const handleSubmit = (title: string) => {
    dispatch(addTodo({ title, isDone: false }))
    setTodoTitle('')
  }

  return (
    <div>
      <InputNewTodo value={todoTitle} onChange={setTodoTitle} onSubmit={handleSubmit} />

      {todos.length > 0 && (
        <label className={styles.summary}>
          <input type="checkbox" checked={allDone} readOnly />
          {allDone ? 'All done!' : `${todos.filter((t) => t.isDone).length} / ${todos.length} done`}
        </label>
      )}

      <hr className={styles.divider} />

      {todos.length === 0 ? (
        <p className={styles.empty}>No todos yet. Add one above!</p>
      ) : (
        todos.map((todo, idx) => (
          <div key={idx} className={styles.todo}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={todo.isDone}
              onChange={() =>
                dispatch(updateTodo({ index: idx, changes: { isDone: !todo.isDone } }))
              }
            />
            <span className={`${styles.title} ${todo.isDone ? styles.done : ''}`}>
              {todo.title}
            </span>
            <UserSelect
              value={todo.user}
              onChange={(userId) => dispatch(updateTodo({ index: idx, changes: { user: userId } }))}
            />
            <button className={styles.remove} onClick={() => dispatch(removeTodo(idx))}>
              &times;
            </button>
          </div>
        ))
      )}
    </div>
  )
}

export default MainApp
