import React, { createContext, useState } from 'react';

export const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');

  const lightTheme = {
    background: '#FFFFFF',
    text: '#000000',
    primary: '#4A90E2',
    secondary: '#F5F5F5',
    border: '#E0E0E0',
    button: '#4A90E2',
    buttonText: '#FFFFFF',
    card: '#F9F9F9'
  };

  const darkTheme = {
    background: '#1A1A1A',
    text: '#FFFFFF',
    primary: '#5BA3F5',
    secondary: '#2A2A2A',
    border: '#404040',
    button: '#5BA3F5',
    buttonText: '#FFFFFF',
    card: '#2A2A2A'
  };

  const changeTheme = (newTheme) => {
    setTheme(newTheme);
  };

  const colors = theme === 'dark' ? darkTheme : lightTheme;

  return (
    <ThemeContext.Provider value={{ theme, changeTheme, colors }}>
      {children}
    </ThemeContext.Provider>
  );
};

