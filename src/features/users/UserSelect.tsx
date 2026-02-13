import { useAppSelector } from '../../store/hooks'
import styles from './UserSelect.module.css'

interface Props {
  value?: number
  onChange: (userId: number) => void
}

function UserSelect({ value, onChange }: Props) {
  const users = useAppSelector((state) => state.users.items)
  const status = useAppSelector((state) => state.users.status)

  return (
    <select
      className={`${styles.select} ${!value ? styles.placeholder : ''}`}
      value={value ?? ''}
      onChange={(e) => onChange(Number(e.target.value))}
      disabled={status === 'loading'}
    >
      <option value="" disabled>
        {status === 'loading' ? 'Loading...' : 'Assign'}
      </option>
      {users.map((user) => (
        <option key={user.id} value={user.id}>
          {user.name}
        </option>
      ))}
    </select>
  )
}

export default UserSelect
