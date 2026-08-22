import { toggleTheme } from "@/features/ThemeSlice";
import { Moon, Search, Sun } from "lucide-react";
import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";

const Navbar = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [mobileOpen, setMobileOpen] = useState(false);
  const { mode } = useSelector(
    (state: { theme: { mode: string } }) => state.theme,
  );

  return (
    <nav className="h-16 w-full flex items-center justify-between px-8">
      <div className="flex items-center gap-10">
        <button
          type="button"
          onClick={() => navigate("/")}
          className="font-bold text-2xl cursor-pointer bg-transparent"
        >
          EaseUi
        </button>

        <div className="hidden sm:flex items-center bg-transparent rounded-md px-3 py-1.5 shadow-xs shadow-gray-300 dark:shadow-none border border-gray-200 dark:border-gray-700">
          <Search size={18} className="text-gray-500 dark:text-gray-400" />
          <input
            type="text"
            placeholder="Search components"
            className="ml-2 bg-transparent outline-none text-sm text-gray-700 dark:text-gray-200 placeholder-gray-400 dark:placeholder-gray-500"
          />
        </div>
      </div>

      <ul className="hidden md:flex items-center gap-6 text-gray-500 dark:text-gray-400">
        <li>
          <button
            type="button"
            onClick={() => navigate("/components/button")}
            className="cursor-pointer hover:text-black dark:hover:text-white"
          >
            Components
          </button>
        </li>
        <li>
          <button
            type="button"
            className="cursor-pointer hover:text-black dark:hover:text-white"
          >
            About
          </button>
        </li>
        <li>
          <button
            type="button"
            className="cursor-pointer hover:text-black dark:hover:text-white"
          >
            Templates
          </button>
        </li>
        {mode === "dark" && (
          <li>
            <button
              type="button"
              aria-label="Use light theme"
              className="cursor-pointer p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
              onClick={() => dispatch(toggleTheme())}
            >
              <Sun size={20} className="text-yellow-400" />
            </button>
          </li>
        )}
        {mode === "light" && (
          <li>
            <button
              type="button"
              aria-label="Use dark theme"
              className="cursor-pointer p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800"
              onClick={() => dispatch(toggleTheme())}
            >
              <Moon size={20} className="text-gray-600 dark:text-gray-400" />
            </button>
          </li>
        )}
      </ul>

      {/* Mobile Hamburger */}
      <button
        type="button"
        className="md:hidden text-gray-700 dark:text-gray-300"
        aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={mobileOpen}
        onClick={() => setMobileOpen((open) => !open)}
      >
        ☰
      </button>
      {mobileOpen && (
        <div className="absolute top-16 right-4 z-50 flex flex-col gap-2 rounded-lg border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-900 p-3 shadow-lg md:hidden">
          <button
            type="button"
            onClick={() => {
              navigate("/components/button");
              setMobileOpen(false);
            }}
          >
            Components
          </button>
          <button type="button" onClick={() => dispatch(toggleTheme())}>
            Toggle theme
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
