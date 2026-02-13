# Code Review

## package.json

> JSON does not support comments, so package.json review notes are placed here.

1. `react-scripts` is deprecated and no longer maintained - should migrate to Vite.
2. All installed packages are outdated. Run `npx npm-check-updates -u` to update them.
3. All `@types/*` and testing packages (`@testing-library/*`, `@types/jest`) should be moved to `devDependencies`.
4. `react-bootstrap` 2.0.0-beta.2 is a beta version - should be swapped to a stable release.
5. No formatting/linting setup. Need to add ESLint + Prettier config. Currently there is only one ESLint rule that disables indent checking.
6. `browserslist` section is standard CRA default config (used by Babel and Autoprefixer to determine target browsers) - no issues here.

## Architecture & project structure

### Mixed component patterns
The project mixes class components (`MainApp`, `InputNewTodo`) with functional components (`App`, `UserSelect`). Same for Redux bindings - `connect()` in MainApp, `useSelector`/`useDispatch` hooks in App and UserSelect. Pick one approach and be consistent. Functional components with hooks is the modern standard.

### No shared types
The `Todo` type is defined locally in `MainApp/index.tsx`. Other components (`UserSelect`, `InputNewTodo`, store) use `any` instead. Should have a shared `types.ts` (or similar) with `Todo`, `RootState`, `AppDispatch` exported and reused everywhere.

### Redux is used but not really
`@reduxjs/toolkit` is installed but none of its features are used - no `createSlice`, no typed hooks, no action creators. The store uses a raw reducer with hand-written string action types, which already caused 2 typo bugs (`CHANGE_TODO` vs `CHANGE_TODOS`, `REMOVE_TODOS` vs `REMOVE_TODO`). Using `createSlice` would eliminate this entire class of bugs.

### State ownership is confusing
`todos` are read from Redux in `App` via `useSelector`, passed as props to `MainApp`, which is wrapped in `connect()` that returns `{}` from `mapStateToProps`. So `MainApp` gets state from parent props but dispatch from `connect`. `UserSelect` reads `todos` independently via `useSelector`. There's no single clear owner of the data flow.

### No separation of concerns
- Business logic (todo toggling, user assignment) lives inside component event handlers and render methods.
- API calls (`fetch` in `UserSelect`) are made directly in components with no service/API layer.
- The user list is fetched independently by every `UserSelect` instance instead of being loaded once and shared.

### Verbose local type names
`UserSelectProps`, `InputNewTodoProps`, `MainAppProps`, etc. - these types are defined and used within a single file. Just `Props` (and `State` for class components) is sufficient and cleaner.

### File naming
All components use `index.tsx` as the filename. This makes it hard to find files in search results, editor tabs, and stack traces - everything shows up as "index.tsx". Prefer naming files after the component: `MainApp.tsx`, `UserSelect.tsx`, etc.

### No error boundaries
No React error boundaries anywhere. A crash in one component (e.g. the uninitialized state in `InputNewTodo`) takes down the entire app with a white screen.
