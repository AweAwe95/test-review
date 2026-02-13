import React from 'react';
import { Form } from 'react-bootstrap';
import { InputNewTodo } from '../InputNewTodo';
import UserSelect from '../UserSelect';
import { connect } from 'react-redux';
import styles from './MainApp.module.css';


type Todo = {
    title: string,
    user?: number,
    isDone: boolean,
}
// REVIEW [STYLE]: Todo type is defined here locally but should be shared across the app
// (store, components). Extract to a shared types file.

type MainAppProps = {
    todos: Todo[],
    addTodo: (t: Todo) => void,
    changeTodo: (todos: Todo[]) => void,
}
type MainAppState = {
    todoTitle: string
};

class Index extends React.Component<MainAppProps, MainAppState> {
// REVIEW [STYLE]: Component is named "Index" - should be named "MainApp" to match the
// folder/module name and for clarity when debugging (React DevTools will show "Index").
    constructor(props: MainAppProps) {
        super(props);
        this.state = { todoTitle: '' }
    }
    handleTodoTitle = (todoTitle: string) => {
        this.setState({ todoTitle })
    }

    handleSubmitTodo = (todo: any) => {
    // REVIEW [STYLE]: `todo: any`  - should be typed as Todo.
        this.props.addTodo(todo)
    }

    render() {
        const { todoTitle } = this.state;
        window.allTodosIsDone = true;
        // REVIEW [BUG/CRITICAL]: Using window global for derived UI state is an anti-pattern.
        // This should be a locally computed value: `const allDone = todos.every(t => t.isDone)`

        this.props.todos.map(t => {
            if (!t.isDone) {
                window.allTodosIsDone = false
            } else {
                window.allTodosIsDone = true
            }
        });
        // REVIEW [BUG/CRITICAL]: This logic is WRONG. It only reflects the state of the LAST
        // todo in the array. If the last todo is done but all others aren't, the checkbox
        // incorrectly shows "all done". The `else` branch resets to `true` on each iteration.
        // Fix: const allDone = todos.length > 0 && todos.every(t => t.isDone);
        // REVIEW [STYLE]: .map() is used for side effects - should use .forEach() or .every().
        // .map() semantically creates a new array which is discarded here.
        // REVIEW [BUG]: Side-effect logic inside render() - computations and mutations
        // should not live in render. Use getDerivedStateFromProps, componentDidUpdate, or
        // simply compute inline without mutations.

        return (
            <div>
                <Form.Check type="checkbox" label="all todos is done!" checked={window.allTodosIsDone}/>
                <hr/>
                <InputNewTodo todoTitle={todoTitle} onChange={this.handleTodoTitle} onSubmit={this.handleSubmitTodo}/>
                {this.props.todos.map((t, idx) => (
                    // REVIEW [BUG]: Missing `key` prop on the <div> inside .map(). React needs
                    // keys to efficiently reconcile lists. Use a unique id, not index.
                    <div className={styles.todo} >
                        {t.title}
                        <UserSelect user={t.user} idx={idx}/>
                        <Form.Check
                            style={{ marginTop: -8, marginLeft: 5 }}
                            // REVIEW [STYLE]: Inline styles - should be in CSS module.
                            type="checkbox" checked={t.isDone} onChange={(e) => {
                            const changedTodos = this.props.todos.map((t, index) => {
                                const res = { ...t }
                                if (index == idx) {
                                    // REVIEW [STYLE]: `==` (loose equality) - use `===` (strict equality).
                                    res.isDone = !t.isDone;
                                }
                                return res;

                            })
                            this.props.changeTodo(changedTodos)

                        }}
                        />
                    </div>
                ))}
            </div>
        );
    }
}

export default connect(
    (state) => ({}),
    // REVIEW [BUG/STRUCTURE]: mapStateToProps returns empty object `{}` - todos are not
    // mapped from Redux state here. They come from the parent App component via props.
    // This works (connect forwards own props) but is confusing and inconsistent.
    // Either connect to store here or remove connect entirely and use hooks.
    (dispatch) => ({
        addTodo: (todo: any) => {
            dispatch({type: 'ADD_TODO', payload: todo});
        },
        changeTodo: (todos: any) => dispatch({type: 'CHANGE_TODOS', payload: todos}),
        removeTodo: (index: number) => dispatch({type: 'REMOVE_TODOS', payload: index}),
        // REVIEW [BUG]: Action type 'REMOVE_TODOS' does not match reducer case 'REMOVE_TODO'.
        // REVIEW [BUG]: removeTodo is defined here but never used anywhere in the component.
    })

)(Index);
