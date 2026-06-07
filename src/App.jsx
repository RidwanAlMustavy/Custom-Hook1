import { useLocalStorage } from "./hooks/useLocalStorage";
import "./index.css";

function App() {
  // Using our custom hook! It saves the state automatically.
  const [theme, setTheme] = useLocalStorage("ui-theme", "light");
  const [name, setName] = useLocalStorage("user-name", "");

  const toggleTheme = () => {
    setTheme(theme === "light" ? "dark" : "light");
  };

  return (
    <div className={`app-container ${theme}`}>
      <div className="card">
        <h1>Custom Hooks Demo</h1>

        <div className="section">
          <p>
            Current Theme: <strong>{theme.toUpperCase()}</strong>
          </p>
          <button onClick={toggleTheme}>Toggle Theme</button>
        </div>

        <div className="section">
          <label htmlFor="name-input">
            Type your name (it will persist on refresh):
          </label>
          <input
            id="name-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter name..."
          />
          {name && <p>Hello, {name}! Try refreshing the page</p>}
        </div>
      </div>
    </div>
  );
}

export default App;
