import { createContext, useContext, useState, useEffect } from 'react';

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  // Always default to 'light', ignore localStorage or system preference
  const [theme] = useState('light');

  useEffect(() => {
    const root = window.document.documentElement;
    // Force remove 'dark' class to ensure light mode
    root.classList.remove('dark');
    // Optionally clear localStorage if we want to reset user preference strictly
    localStorage.setItem('theme', 'light');
  }, []);

  const toggleTheme = () => {
    // No-op: Disable toggling
    console.log("Theme toggling is disabled. Light mode only.");
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => useContext(ThemeContext);
