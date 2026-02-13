import React from 'react';
import styles from './InputNewTodo.module.css'

type InputNewTodoProps = {
    todoTitle: string,
    onChange: (todoTitle: string) => void,
    onSubmit: (todo: any) => void,
    // REVIEW [STYLE]: `any` - should use the shared Todo type.

}
type InputNewTodoState = {
    value: string
}

export class InputNewTodo extends React.Component<InputNewTodoProps, InputNewTodoState> {
// REVIEW [STRUCTURE]: This is a class component with no real need for lifecycle methods.
// Could be a simple functional component with hooks. The internal state duplicates
// the parent's state (props.todoTitle), creating a sync problem (see below).
// REVIEW [BUG/CRITICAL]: No constructor, no initial state assignment.
// `this.state` is null on first render. Accessing `this.state.value` in handleKeyDown
// will throw: "TypeError: Cannot read property 'value' of null".
// Must initialize state: `state: InputNewTodoState = { value: '' }`

    componentDidUpdate(prevProps: Readonly<InputNewTodoProps>, prevState: Readonly<InputNewTodoState>, snapshot?: any) {
        if (this.props.todoTitle !== prevProps.todoTitle) {
            this.setState({value: this.props.todoTitle})
        }
    }
    // REVIEW [BUG]: componentDidUpdate syncs props.todoTitle → state.value, but
    // the input displays props.todoTitle while handleKeyDown reads state.value.
    // These are two separate values that can be out of sync. The component should use
    // ONE source of truth - either controlled (props only) or uncontrolled (state only).

    handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        this.props.onChange(e.target.value);
    }

    handleKeyDown = (event: React.KeyboardEvent) => {
        if (event.keyCode !== 13) {
        // REVIEW [STYLE]: event.keyCode is deprecated. Use event.key === 'Enter' instead.
            return;
        }

        event.preventDefault();

        var val = this.state.value.trim();
        // REVIEW [STYLE]: `var` should be `const`. `var` is function-scoped
        // and is considered outdated in modern JS/TS.

        if (val) {
            this.props.onSubmit({
                title: this.state.value,
                // REVIEW [BUG]: Uses this.state.value instead of this.props.todoTitle.
                // Since the input is controlled by props.todoTitle, the submitted value
                // might not match what the user sees in the input.
                isDone: false,
            });
            this.props.onChange('');
        }
    }

    render() {
        return (
            <input
                className={styles['new-todo']}
                type="text"
                value={this.props.todoTitle}
                onChange={this.handleChange}
                onKeyDown={this.handleKeyDown}
                placeholder="What needs to be done?"
            />
        );
    }
}
