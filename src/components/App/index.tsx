import React from 'react';
import logo from '../../logo.svg';
// REVIEW [CLEANUP]: Unused import - logo is commented out below. Should be removed.
import './App.css';
import MainApp from '../MainApp';
import {
    useSelector,
} from 'react-redux';

function App() {
    const todos = useSelector((state: {list: { todos: any[] }}) => state.list.todos);
    // REVIEW [STYLE]: Inline type assertion `{list: { todos: any[] }}` - should use a shared RootState type.
    // Also `any[]` defeats TypeScript; define a proper Todo type and reuse it.
  return (
      // REVIEW [STYLE]: Inconsistent indentation - return is indented with 2 spaces, but component body uses 4.
      // туду лист для юзеров:
      // REVIEW [STYLE]: Comment in Russian ("туду лист для юзеров"). Keep all comments in one language (English).
    <div className="App main">
      <header className="App-header">
        TODO list with users:
        {/*<img src={logo} className="App-logo" alt="logo" />*/}
      </header>
        {/* MAIN APP: */}
        <MainApp todos={todos}/>
        {/* REVIEW [STRUCTURE]: todos are fetched here via useSelector and passed as props to MainApp,
            but MainApp also uses connect(). This is a mixed pattern - either let MainApp
            connect to the store itself, or pass everything via props. Not both. */}

        <footer className='App-footer'>
              <a
                href="https://example.org"
                target="_blank"
                // REVIEW [BUG]: target="_blank" without rel="noopener noreferrer" is a security risk
                // (reverse tabnapping). Add rel="noopener noreferrer".
                className={"App-footer-link"}
                // REVIEW [STYLE]: className value is a plain string - curly braces are unnecessary.
                // Use className="App-footer-link" instead.
              >
                All right reserved
              </a>
        </footer>
    </div>
  );
}

export default App;
