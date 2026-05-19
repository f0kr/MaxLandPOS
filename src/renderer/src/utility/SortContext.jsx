import { useState, createContext } from "react";

const SortContext = createContext()

const SortProvider = ({ children }) => {
    const [selectedCategory, setSelectedCategory] = useState(null)
    const onCategorySelect = (category)=>{
        setSelectedCategory(category)
    }
    return(
        <SortContext.Provider value = {{selectedCategory, setSelectedCategory, onCategorySelect}}>
            {children}
        </SortContext.Provider>
    )
}

export { SortProvider, SortContext }