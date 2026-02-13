import { configureStore } from '@reduxjs/toolkit'
// REVIEW [STRUCTURE]: @reduxjs/toolkit is installed but not properly utilized.
// Should use createSlice() which provides immutable updates via Immer, auto-generated
// action creators, and typed action constants - eliminating the typo bugs found below.
// REVIEW [STRUCTURE]: No TypeScript types for state or actions. The entire store is untyped.
// Should define RootState, AppDispatch, and use typed hooks (useAppSelector, useAppDispatch).
// REVIEW [STRUCTURE]: Raw string action types ('ADD_TODO', 'REMOVE_TODO', etc.) are fragile
// and have already caused multiple bugs due to typos in dispatching components.

export default configureStore({
    reducer: {
        list: (state = {todos: []}, action) => {
            switch (action.type) {
                case 'ADD_TODO': {
                    const newState = state;
                    newState.todos.push(action.payload);
                    return newState;
                    // REVIEW [BUG/CRITICAL]: Direct state mutation! `const newState = state` creates
                    // a reference, not a copy. `push()` mutates the original state object.
                    // Redux compares by reference  - it sees the same object and SKIPS re-render.
                    // New todos will NOT appear on screen.
                    // Fix: return { ...state, todos: [...state.todos, action.payload] }
                }
                case 'REMOVE_TODO': {
                    // REVIEW [BUG]: This action type is 'REMOVE_TODO' but MainApp dispatches
                    // 'REMOVE_TODOS' (with S). The action never reaches this case.
                    return {
                        ...state,
                        todos: state.todos.filter((t: any, index: number) => index !== action.payload),
                    };
                }
                case 'CHANGE_TODOS': {
                    return {
                        todos: action.payload,
                    };
                }
                default:
                    return state;
            }
        }
    }
})
