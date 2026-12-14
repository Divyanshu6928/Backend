import { createContext ,useState } from "react";

export const AuthContext = createContext()

export const AuthProvider = ({children})=>{
    const [loading, setLoading] = useState(true)
    const [user,setUSer] = useState(null)

    return <AuthContext.Provider value={{loading,setLoading,user,setUSer}}>
        {children}
    </AuthContext.Provider>
}