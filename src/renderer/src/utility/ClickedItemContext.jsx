import { useState, createContext } from "react";

const ClickedItemContext = createContext()

const ClickedItemProvider = ({ children }) => {
    const [clickedItem, setClickedItem] = useState(null)
    const [isListening, setIsListening] = useState(true)

    const handleSettingClickedItem = (item)=>{
        setClickedItem(item)
    }

    const handleSettingListen = (display)=>{
        if (display){
            setIsListening(false);
        
        }else{
            setIsListening(true);
        }
        console.log(isListening)
    }

    return(
        <ClickedItemContext.Provider value = {{clickedItem, setClickedItem, handleSettingClickedItem, isListening, handleSettingListen}}>
            {children}
        </ClickedItemContext.Provider>
    )
}

export { ClickedItemProvider, ClickedItemContext }