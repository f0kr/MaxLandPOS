import { useState, useEffect } from "react";
import { useProducts } from "./useProducts";
import { createContext } from "react";

const SearchContext = createContext();

const SearchProvider = ({ children }) => {

    const [query, setQuery] = useState('');
    const [results, setResults] = useState([]);
    const data = useProducts();

    useEffect(() => {
        const normalizedQuery = query.toLowerCase();
    
        const filteredResults = query
            ? data.filter(item => item.name.toLowerCase().includes(normalizedQuery))
            : data;
    
        setResults(filteredResults);
    }, [query, data]);
    

    const handleInputChange = (e) => {
        setQuery(e.target.value);

    };

    return(
        <SearchContext.Provider value={{ query, setQuery, handleInputChange, results }}>
            {children}
        </SearchContext.Provider>
    )
    
}

export { SearchContext, SearchProvider };
