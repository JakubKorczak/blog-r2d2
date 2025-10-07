import { useState, useEffect } from "react";
import { ThemeContext } from "./theme";

export function ThemeProvider({ children }) {
  // Initialize theme from localStorage or default to system preference
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== "undefined") {
      const savedTheme = localStorage.getItem("theme");
      if (savedTheme) {
        return savedTheme === "dark";
      }
      // Default to light mode for testing
      return false;
    }
    return false; // Default to light if no window (SSR)
  });

  const toggleTheme = () => {
    setIsDark(!isDark);
  };

  // Apply theme to html element and save to localStorage
  useEffect(() => {
    const html = document.documentElement;

    if (isDark) {
      html.classList.add("dark");
    } else {
      html.classList.remove("dark");
    }

    // Save to localStorage
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
