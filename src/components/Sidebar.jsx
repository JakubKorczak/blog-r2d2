import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { topics } from "../mockData";
import {
  HamburgerMenuIcon,
  Cross1Icon,
  SunIcon,
  MoonIcon,
} from "@radix-ui/react-icons";
import { useTheme } from "../hooks/useTheme";

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  return (
    <>
      {/* Sidebar desktop */}
      <aside
        className="theme-bg-sidebar w-64 min-h-screen p-6 hidden md:block border-r transition-colors duration-200"
        style={{ borderColor: "var(--border-color)" }}
      >
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-lg font-semibold">Topics</h2>
          <button
            onClick={toggleTheme}
            className="p-2 rounded theme-bg-sidebar-hover transition-colors"
            aria-label="Toggle theme"
          >
            {isDark ? (
              <SunIcon width={20} height={20} />
            ) : (
              <MoonIcon width={20} height={20} />
            )}
          </button>
        </div>
        <nav>
          <ul>
            {topics.map((topic) => (
              <li key={topic.id}>
                <Link
                  to={`/${topic.id}`}
                  className={`block py-2 px-4 rounded transition-colors duration-200 ${
                    location.pathname.includes(topic.id)
                      ? "bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white"
                      : "hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300"
                  }`}
                >
                  {topic.name}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </aside>
      {/* Hamburger mobile */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setOpen((o) => !o)}
          className="p-2 bg-zinc-200 dark:bg-zinc-900 rounded shadow-lg transition-colors duration-200"
        >
          <HamburgerMenuIcon
            width={32}
            height={32}
            className="text-zinc-900 dark:text-white"
          />
        </button>
      </div>
      {/* Mobile nav */}
      {open && (
        <>
          <div
            className="fixed inset-0 bg-black z-40 opacity-50"
            onClick={() => setOpen(false)}
          />
          <nav className="fixed top-0 left-0 w-64 h-full bg-zinc-100 dark:bg-zinc-900 z-50 p-6 pt-20 shadow-2xl flex flex-col transition-colors duration-200">
            <button
              className="absolute top-4 right-4 text-zinc-900 dark:text-white p-2"
              onClick={() => setOpen(false)}
              aria-label="Zamknij nawigację"
            >
              <Cross1Icon width={28} height={28} />
            </button>
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-lg font-semibold text-zinc-900 dark:text-white">
                Topics
              </h2>
              <button
                onClick={toggleTheme}
                className="p-2 rounded hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors"
                aria-label="Toggle theme"
              >
                {isDark ? (
                  <SunIcon
                    width={20}
                    height={20}
                    className="text-zinc-900 dark:text-white"
                  />
                ) : (
                  <MoonIcon
                    width={20}
                    height={20}
                    className="text-zinc-900 dark:text-white"
                  />
                )}
              </button>
            </div>
            <ul className="mt-8">
              {topics.map((topic) => (
                <li key={topic.id}>
                  <Link
                    to={`/${topic.id}`}
                    className={`block py-2 px-4 rounded transition-colors duration-200 ${
                      location.pathname.includes(topic.id)
                        ? "bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white"
                        : "hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300"
                    }`}
                    onClick={() => setOpen(false)}
                  >
                    {topic.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </>
      )}
    </>
  );
}
