import { createContext } from "react";
import { useNavigate } from "react-router-dom";

export const AppContext = createContext();

export const AppContextProvider = ({children})=>{

    const navigate = useNavigate();
    const [user, setUser] = useSate(null)
    const [isSeller, setIsSeller] = useSate(false)

    const value = {navigate, user, setUser, setIsSeller, isSeller}

    

    return <AppContext.Provider value={value}>
        {children}
        </AppContext.Provider>
}

export const useAppcontext = ()=>{
    return useContext(AppContext)
}