import { useSelector } from "react-redux";
import type { RootState } from "./app/store";
import { Counter } from "./features/counter/Counter";
import { Quotes } from "./features/quotes/Quotes";
import { ThemeToggle } from "./features/theme/themeToggle";
import logo from "./logo.svg";
import "./App.css";

export const App = () => {
  const currentTheme = useSelector((state: RootState) => state.theme.currentTheme);

  return (
    <div 
      className="App"
      style={{
        backgroundColor: currentTheme === 'light' ? '#ffffff' : '#121212',
        minHeight: '100vh',
        transition: 'background-color 0.3s ease',
      }}
    >
      <header 
        className="App-header"
        style={{
          color: currentTheme === 'light' ? '#000' : '#fff',
        }}
      >
        <ThemeToggle />
        <img src={logo} className="App-logo" alt="logo" />
        <Counter />
        <p>
          Edit <code>src/App.tsx</code> and save to reload.
        </p>
        <Quotes />
        <span>
          <span>Learn </span>
          <a
            className="App-link"
            href="https://reactjs.org"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: currentTheme === 'light' ? '#61dafb' : '#21a1f1',
            }}
          >
            React
          </a>
          <span>, </span>
          <a
            className="App-link"
            href="https://redux.js.org"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: currentTheme === 'light' ? '#61dafb' : '#21a1f1',
            }}
          >
            Redux
          </a>
          <span>, </span>
          <a
            className="App-link"
            href="https://redux-toolkit.js.org"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: currentTheme === 'light' ? '#61dafb' : '#21a1f1',
            }}
          >
            Redux Toolkit
          </a>
          <span>, </span>
          <a
            className="App-link"
            href="https://react-redux.js.org"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: currentTheme === 'light' ? '#61dafb' : '#21a1f1',
            }}
          >
            React Redux
          </a>
          ,<span> and </span>
          <a
            className="App-link"
            href="https://reselect.js.org"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: currentTheme === 'light' ? '#61dafb' : '#21a1f1',
            }}
          >
            Reselect
          </a>
        </span>
      </header>
    </div>
  );
};