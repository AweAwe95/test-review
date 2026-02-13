import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import styles from './UserSelect.module.css';

type UserSelectProps = {
    user?: number,
    idx: number,
}

function UserSelect(props: UserSelectProps) {
    const dispatch = useDispatch();
    const todos = useSelector((state: {list: { todos: any[] }}) => state.list.todos);
    // REVIEW [STYLE]: Same inline type assertion as in App  - should use a shared RootState type.
    React.useEffect(
    // REVIEW [STYLE]: Hook ordering  - useState should be declared BEFORE useEffect.
    // Hooks work regardless of order, but convention is: state first, then effects.
        () => {
            console.log('userSelect');
            // REVIEW [CLEANUP]: console.log left in production code. Remove.
            fetch('https://jsonplaceholder.typicode.com/users/').then(
                (users) => users.json(),
            ).then(users => setOptions(users))
            // REVIEW [BUG/PERFORMANCE]: This fetch runs on EVERY UserSelect mount.
            // Each todo item renders its own UserSelect, so N todos = N identical API calls.
            // Users list should be fetched ONCE at a higher level (e.g. in Redux store or a
            // shared context) and passed down or selected from store.
            // REVIEW [BUG]: No error handling - if the request fails (network error, 500, etc.),
            // the promise rejection is silently swallowed. Should have a .catch() handler.
            // REVIEW [BUG]: No loading state - the select is rendered empty while data is loading.
            // Should show a placeholder or loading indicator.
        },
        [],
    )
    const [options, setOptions] = React.useState([]);

    const { idx } = props;
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        const changedTodos = todos.map((t, index) => {
            const res = { ...t }
            if (index == idx) {
                // REVIEW [STYLE]: `==` (loose equality)  - use `===` (strict equality).
                console.log('props.user', props.user);
                // REVIEW [CLEANUP]: console.log left in production code. Remove.
                res.user = e.target.value;
            }
            return res;
        })
        dispatch({type: 'CHANGE_TODO', payload: changedTodos})
        // REVIEW [BUG/CRITICAL]: Action type 'CHANGE_TODO' does not match reducer case 'CHANGE_TODOS'
        // (missing S). This dispatch is silently ignored - selecting a user does NOTHING.
    }

    return (
        <select name="user" className={styles.user} onChange={handleChange}>
            {/* REVIEW [BUG]: No default/placeholder option - the first user is auto-selected visually
                but no onChange fires, so the stored value is undefined until the user manually changes it. */}
            {options.map((user: any) => <option value={user.id}>{user.name}</option>)}
            {/* REVIEW [BUG]: Missing `key` prop on <option> elements inside .map(). */}
        </select>
    );
}

export default UserSelect;
