import { useSelector, useDispatch } from "react-redux";
import { toggleTheme } from "../features/themeSlice";

export default function ThemeSwitcher() {
  const mode = useSelector((state) => state.theme.mode);
  const dispatch = useDispatch();

  return (
    <button onClick={() => dispatch(toggleTheme())}>
      Switch to {mode === "light" ? "Dark" : "Light"} Mode
    </button>
  );
}