import { useState, createContext, useEffect } from "react";
import toast from "react-hot-toast";

const DollarContext = createContext()

const DollarProvider = ({ children }) => {
    const [dollarPrice, setDollarPrice] = useState(149000)
    const [preferedPrice, setPreferredPrice] = useState('IQD')

    const handleSettingDollarPrice = (price)=> {
        if(price){
            setDollarPrice(price)
        }else toast.error('ادخل سعرًا')
        
    }

    const handleSettingPreferedPrice = ()=> {
        if(preferedPrice === 'IQD'){
            setPreferredPrice('USD')
        }else{
            setPreferredPrice('IQD')
        }

    }

    return(
        <DollarContext.Provider value = {{handleSettingDollarPrice, dollarPrice, preferedPrice, handleSettingPreferedPrice}}>
            {children}
        </DollarContext.Provider>
    )
}

export { DollarContext, DollarProvider }