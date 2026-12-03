import { useSelector } from "react-redux";
import ThemeSwitcher from "./components/ThemeSwitcher";
import Counter from "./components/Counter";
import ShoppingList from "./components/ShoppingList";
import "./App.css";

export default function App() {
  const mode = useSelector((state) => state.theme.mode);

  return (
    <div className={`app ${mode}`}>
      <header className="top-bar">
        <h1>Redux Toolkit 3-in-1</h1>
        <ThemeSwitcher />
      </header>
      <Counter />
      <ShoppingList />
    </div>
  );
}