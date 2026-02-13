import styles from './InputNewTodo.module.css'

interface Props {
  value: string
  onChange: (value: string) => void
  onSubmit: (title: string) => void
}

function InputNewTodo({ value, onChange, onSubmit }: Props) {
  const trimmed = value.trim()

  const handleSubmit = () => {
    if (trimmed) {
      onSubmit(trimmed)
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className={styles.wrapper}>
      <input
        className={styles.input}
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="What needs to be done?"
      />
      <button className={styles.button} onClick={handleSubmit} disabled={!trimmed}>
        Add
      </button>
    </div>
  )
}

export default InputNewTodo
