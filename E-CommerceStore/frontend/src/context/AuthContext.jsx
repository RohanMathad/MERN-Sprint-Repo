import { createContext, useContext, useState } from "react"


const AuthContext = createContext()

export  const AuthProvider = ({children}) => {

    const [token,setToken] = useState(() => localStorage.getItem('token') || null)

    const [user, setUser] = useState(() => {
        const savedUser = localStorage.getItem('user')
        if(!savedUser||savedUser==='undefined' ) return null

        try {
            return JSON.parse(savedUser);
        } catch (error) {
            return null
        }
    })

    const login = (userData, authToken)=>{
        localStorage.setItem('token', authToken)
        localStorage.setItem('user', JSON.stringify(userData))
        setToken(authToken)
        setUser(userData)
    }

    const logout = () => {
        localStorage.clear();
        setToken(null)
        setUser(null)
    }

    return (
        <AuthContext.Provider value={{user,token,login,logout}}>
            {children}
        </AuthContext.Provider>
    )


}

export const useAuth = ()=> {
    return useContext(AuthContext)
}



