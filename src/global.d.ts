declare global {
    interface Window {
        allTodosIsDone: boolean;
    }
}
// REVIEW: This file exists solely to support the window.allTodosIsDone hack in MainApp.
// Extending the global Window interface for derived UI state is an anti-pattern.
// This value should be computed locally (e.g.`const allDone = todos.every(t => t.isDone)`)
// and this file should be removed entirely.

export {}
