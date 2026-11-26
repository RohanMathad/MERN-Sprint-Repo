import { RouterProvider } from 'react-router-dom'
import { AppThemeProvider } from "./context/ThemeContext";
import {AuthProvider} from './context/AuthContext'
import router from "./routes/AppRoutes";

export default function App(){
  return (
    <AppThemeProvider>
      <AuthProvider>
        <RouterProvider router={router} />
      </AuthProvider>
    </AppThemeProvider>
  )
}