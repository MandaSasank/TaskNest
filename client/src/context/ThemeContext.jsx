
import { createContext, useContext, useEffect, useState } from "react";

const ThemeContext = createContext(null);

const sizes = ["Very Small", "Small", "Medium", "Large", "Extra Large"];

export function ThemeProvider({ children }) {
  const [theme, setTheme] = useState(
    () => localStorage.getItem("tasknest_theme") || "light"
  );

  const [interfaceSize, setInterfaceSize] = useState(
    () => localStorage.getItem("tasknest_size") || "Medium"
  );

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("tasknest_theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute(
      "data-interface-size",
      interfaceSize.toLowerCase().replace(" ", "-")
    );
    localStorage.setItem("tasknest_size", interfaceSize);
  }, [interfaceSize]);

  const toggleTheme = () => {
    setTheme((current) => current === "light" ? "dark" : "light");
  };

  return (
    <ThemeContext.Provider
      value={{ theme, setTheme, toggleTheme, interfaceSize, setInterfaceSize, sizes }}
    >
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  return useContext(ThemeContext);
}
