import { createContext, useContext, useState } from 'react'
import {ThemeProvider} from 'styled-components'
import { darkTheme, lightTheme } from '../theme/theme'
import { GlobalStyles } from '../theme/GlobalStyles.js'

const ThemeContext = createContext()


export const AppThemeProvider = ({children}) => {

    const [isDark, setIsDark] = useState(false)
    const toggleTheme = () => setIsDark((theme) => !theme)

  return (
    <ThemeContext.Provider value={{ isDark,toggleTheme}}>
        <ThemeProvider theme={isDark ? darkTheme : lightTheme}>
            <GlobalStyles/>
            {children}
        </ThemeProvider>
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)