
//  2
import { createContext, useContext, useState } from 'react'
import { ThemeProvider, createGlobalStyle } from 'styled-components'
import { lightTheme, darkTheme } from '../theme/themes'

// Global CSS reset that reads directly from ThemeProvider
const GlobalStyle = createGlobalStyle`
  * {
    box-sizing: border-box;
    margin: 0;
    padding: 0;
  }

  body {
    font-family: system-ui, -apple-system, sans-serif;
    background-color: ${({ theme }) => theme.bg};
    color: ${({ theme }) => theme.text};
    transition: background-color 0.2s ease, color 0.2s ease;
  }
`

const ThemeContext = createContext()

export const AppThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false)

  const toggleTheme = () => setIsDark((prev) => !prev)
  const activeTheme = isDark ? darkTheme : lightTheme

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      <ThemeProvider theme={activeTheme}>
        <GlobalStyle />
        {children}
      </ThemeProvider>
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)