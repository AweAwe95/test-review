import { useState } from 'react'
import { useAppDispatch, useAppSelector } from '../../store/hooks'
import { addTodo, updateTodo, removeTodo, selectAllTodos } from './todoSlice'
import TodoInput from './TodoInput'
import UserSelect from '../users/UserSelect'
import styles from './TodoList.module.css'

function TodoList() {
  const dispatch = useAppDispatch()
  const todos = useAppSelector((state) => selectAllTodos(state.todos))
  const [todoTitle, setTodoTitle] = useState('')

  const allDone = todos.length > 0 && todos.every((t) => t.isDone)

  const handleSubmit = (title: string) => {
    dispatch(addTodo(title))
    setTodoTitle('')
  }

  return (
    <div>
      <TodoInput value={todoTitle} onChange={setTodoTitle} onSubmit={handleSubmit} />

      {todos.length > 0 && (
        <p className={styles.summary}>
          {allDone ? 'All done!' : `${todos.filter((t) => t.isDone).length} / ${todos.length} done`}
        </p>
      )}

      <hr className={styles.divider} />

      {todos.length === 0 ? (
        <p className={styles.empty}>No todos yet. Add one above!</p>
      ) : (
        todos.map((todo) => (
          <div key={todo.id} className={styles.todo}>
            <input
              type="checkbox"
              className={styles.checkbox}
              checked={todo.isDone}
              onChange={() =>
                dispatch(updateTodo({ id: todo.id, changes: { isDone: !todo.isDone } }))
              }
            />
            <span className={`${styles.title} ${todo.isDone ? styles.done : ''}`}>
              {todo.title}
            </span>
            <UserSelect
              value={todo.user}
              onChange={(userId) =>
                dispatch(updateTodo({ id: todo.id, changes: { user: userId } }))
              }
            />
            <button className={styles.remove} onClick={() => dispatch(removeTodo(todo.id))}>
              &times;
            </button>
          </div>
        ))
      )}
    </div>
  )
}

export default TodoList
