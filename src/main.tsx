import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Provider } from "react-redux";
import { store } from "./store/Store.tsx";
import { setTheme } from "./features/ThemeSlice.tsx";

const storedTheme = localStorage.getItem("theme");
const savedTheme = storedTheme === "dark" ? "dark" : "light";
store.dispatch(setTheme(savedTheme));

const syncTheme = () => {
  const mode = store.getState().theme.mode;
  document.documentElement.setAttribute("data-theme", mode);
  localStorage.setItem("theme", mode);
};

syncTheme();
store.subscribe(syncTheme);

createRoot(document.getElementById("root")!).render(
  <Provider store={store}>
    <App />
  </Provider>
);
