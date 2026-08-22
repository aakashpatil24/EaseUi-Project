import { toggleTheme } from "@/features/ThemeSlice";
import { Blocks, Moon, Search, Sun, X } from "lucide-react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router";

const searchableComponents = [
  { name: "Button", path: "/components/button", keywords: "action click cta" },
  { name: "Card", path: "/components/card", keywords: "content surface panel" },
  { name: "Modal", path: "/components/modal", keywords: "dialog overlay popup" },
  { name: "Input", path: "/components/input", keywords: "form password number textarea" },
  { name: "TextField", path: "/components/textfield", keywords: "copy truncate field form" },
  { name: "Select", path: "/components/select", keywords: "dropdown multi option chips" },
  { name: "Toggle", path: "/components/toggle", keywords: "switch toggle button group" },
  { name: "Slider", path: "/components/slider", keywords: "range value control" },
  { name: "Navbar", path: "/components/navbar", keywords: "navigation header menu" },
  { name: "Carousel", path: "/components/carousel", keywords: "slider gallery slides" },
  { name: "Tooltip", path: "/components/tooltip", keywords: "hint popup hover" },
  { name: "Layout", path: "/components/layout", keywords: "grid flex stack container section" },
  { name: "DatePicker", path: "/components/datepicker", keywords: "calendar date form" },
];

type ComponentSearchProps = {
  className?: string;
  autoFocus?: boolean;
  onNavigate?: () => void;
};

const ComponentSearch = ({
  className = "",
  autoFocus = false,
  onNavigate,
}: ComponentSearchProps) => {
  const navigate = useNavigate();
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const generatedId = useId();
  const listboxId = `${generatedId}-results`;

  const results = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return searchableComponents.slice(0, 6);
    return searchableComponents.filter(({ name, keywords }) =>
      `${name} ${keywords}`.toLowerCase().includes(normalizedQuery),
    );
  }, [query]);

  useEffect(() => {
    if (autoFocus) inputRef.current?.focus();
  }, [autoFocus]);

  useEffect(() => {
    const closeOnOutsideClick = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", closeOnOutsideClick);
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, []);

  const selectResult = (index: number) => {
    const result = results[index];
    if (!result) return;
    navigate(result.path);
    setQuery("");
    setIsOpen(false);
    onNavigate?.();
  };

  return (
    <div ref={containerRef} className={`relative w-64 ${className}`}>
      <div className="flex items-center rounded-lg border border-gray-200 bg-white/70 px-3 py-2 shadow-sm transition focus-within:border-indigo-400 focus-within:ring-2 focus-within:ring-indigo-100 dark:border-gray-700 dark:bg-gray-900/70 dark:focus-within:border-indigo-600 dark:focus-within:ring-indigo-950">
        <Search
          size={17}
          className="shrink-0 text-gray-400 dark:text-gray-500"
          aria-hidden="true"
        />
        <input
          ref={inputRef}
          type="search"
          value={query}
          autoFocus={autoFocus}
          role="combobox"
          aria-label="Search components"
          aria-autocomplete="list"
          aria-expanded={isOpen}
          aria-controls={listboxId}
          aria-activedescendant={
            isOpen && results[activeIndex]
              ? `${generatedId}-result-${activeIndex}`
              : undefined
          }
          placeholder="Search components"
          className="ml-2 min-w-0 flex-1 bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400 dark:text-gray-200 dark:placeholder:text-gray-500 [&::-webkit-search-cancel-button]:hidden"
          onFocus={() => setIsOpen(true)}
          onChange={(event) => {
            setQuery(event.target.value);
            setActiveIndex(0);
            setIsOpen(true);
          }}
          onKeyDown={(event) => {
            if (event.key === "ArrowDown") {
              event.preventDefault();
              setIsOpen(true);
              setActiveIndex((index) =>
                results.length ? (index + 1) % results.length : 0,
              );
            } else if (event.key === "ArrowUp") {
              event.preventDefault();
              setIsOpen(true);
              setActiveIndex((index) =>
                results.length
                  ? (index - 1 + results.length) % results.length
                  : 0,
              );
            } else if (event.key === "Enter" && isOpen) {
              event.preventDefault();
              selectResult(activeIndex);
            } else if (event.key === "Escape") {
              setIsOpen(false);
              inputRef.current?.blur();
            }
          }}
        />
        {query && (
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setActiveIndex(0);
              inputRef.current?.focus();
            }}
            className="ml-1 rounded p-0.5 text-gray-400 transition hover:bg-gray-100 hover:text-gray-700 dark:hover:bg-gray-800 dark:hover:text-gray-200"
            aria-label="Clear component search"
          >
            <X size={14} />
          </button>
        )}
      </div>

      {isOpen && (
        <div
          id={listboxId}
          role="listbox"
          aria-label="Component search results"
          className="absolute left-0 right-0 top-full z-50 mt-2 overflow-hidden rounded-xl border border-gray-200 bg-white p-1.5 shadow-2xl shadow-gray-900/10 dark:border-gray-700 dark:bg-gray-900 dark:shadow-black/30"
        >
          <div className="px-2 py-1.5 text-[11px] font-bold uppercase tracking-wider text-gray-400 dark:text-gray-500">
            {query ? `${results.length} results` : "Popular components"}
          </div>
          {results.length ? (
            results.map((result, index) => (
              <button
                key={result.path}
                id={`${generatedId}-result-${index}`}
                type="button"
                role="option"
                aria-selected={activeIndex === index}
                onMouseEnter={() => setActiveIndex(index)}
                onMouseDown={(event) => event.preventDefault()}
                onClick={() => selectResult(index)}
                className={`flex w-full items-center gap-3 rounded-lg px-2.5 py-2 text-left text-sm transition ${
                  activeIndex === index
                    ? "bg-indigo-50 text-indigo-700 dark:bg-indigo-950/60 dark:text-indigo-300"
                    : "text-gray-700 hover:bg-gray-50 dark:text-gray-200 dark:hover:bg-gray-800"
                }`}
              >
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400">
                  <Blocks size={14} aria-hidden="true" />
                </span>
                <span className="font-medium">{result.name}</span>
                <span className="ml-auto text-xs text-gray-400">Open</span>
              </button>
            ))
          ) : (
            <div className="px-3 py-6 text-center">
              <Search
                size={20}
                className="mx-auto mb-2 text-gray-300 dark:text-gray-600"
                aria-hidden="true"
              />
              <p className="text-sm font-medium text-gray-600 dark:text-gray-300">
                No components found
              </p>
              <p className="mt-1 text-xs text-gray-400">
                Try a name like Button or Select.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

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

        <ComponentSearch className="hidden sm:block" />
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
          <a
            href="/#about"
            className="cursor-pointer hover:text-black dark:hover:text-white"
          >
            About
          </a>
        </li>
        <li>
          <a
            href="/#quick-start"
            className="cursor-pointer hover:text-black dark:hover:text-white"
          >
            Quick start
          </a>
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
        <div className="absolute left-4 right-4 top-16 z-40 flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-3 shadow-xl dark:border-gray-700 dark:bg-gray-900 md:left-auto md:w-80 md:hidden">
          <ComponentSearch
            className="w-full sm:hidden"
            autoFocus
            onNavigate={() => setMobileOpen(false)}
          />
          <button
            type="button"
            onClick={() => {
              navigate("/components/button");
              setMobileOpen(false);
            }}
          >
            Components
          </button>
          <a href="/#about" onClick={() => setMobileOpen(false)}>
            About
          </a>
          <a href="/#quick-start" onClick={() => setMobileOpen(false)}>
            Quick start
          </a>
          <button type="button" onClick={() => dispatch(toggleTheme())}>
            Toggle theme
          </button>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
