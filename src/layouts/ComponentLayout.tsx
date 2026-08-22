import { useState } from "react";
import { NavLink, Outlet, useLocation } from "react-router";
import { Menu } from "lucide-react";

const ComponentLayout = () => {
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const components = [
    "Button",
    "Card",
    "Modal",
    "Input",
    "TextField",
    "Select",
    "Toggle",
    "Slider",
    "Navbar",
    "Carousel",
    "Tooltip",
    "Layout",
    "DatePicker",
  ];

  return (
    <div className="flex min-h-screen text-gray-900 dark:text-gray-100">
      <aside
        className={`
          w-64 p-6 flex flex-col
          border-r border-gray-200 dark:border-gray-700
          fixed md:static top-0 left-0 h-full z-20
          bg-white dark:bg-gray-900
          transform ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} 
          transition-transform duration-300 ease-in-out
          md:translate-x-0
        `}
      >
        <h2 className="text-md font-bold mb-6 text-gray-900 dark:text-gray-100">
          Components
        </h2>
        <ul className="flex flex-col gap-2">
          {components.map((item) => (
            <li key={item}>
              <NavLink
                to={item.toLowerCase()}
                onClick={() => setSidebarOpen(false)}
                className={`block hover:text-black dark:hover:text-white text-md hover:translate-x-1 transition-all duration-200 ease-in-out ${
                  location.pathname === `/components/${item.toLowerCase()}`
                    ? "text-black dark:text-white"
                    : "text-gray-400 dark:text-gray-500"
                }`}
              >
                {item}
              </NavLink>
            </li>
          ))}
        </ul>
      </aside>

      <div className="flex-1 ml-10 overflow-auto h-screen p-6">
        <button
          className="md:hidden mb-4 text-gray-700 dark:text-gray-300"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          aria-label={
            sidebarOpen
              ? "Close component navigation"
              : "Open component navigation"
          }
          aria-expanded={sidebarOpen}
        >
          <Menu size={24} />
        </button>

        <Outlet />
      </div>
    </div>
  );
};

export default ComponentLayout;
