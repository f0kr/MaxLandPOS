import { useState, createContext } from "react";

const UpdateContext = createContext()

const UpdateProvider = ({ children }) => {
    const [updating, isUpdating] = useState(false)
    
    return(
        <UpdateContext.Provider value = {{updating, isUpdating}}>
            {children}
        </UpdateContext.Provider>
    )
}

export { UpdateProvider, UpdateContext }