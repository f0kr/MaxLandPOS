import { createContext, useState, useEffect } from "react";

const DisplayContext = createContext();

const DisplayProvider = ({children}) => {
    const [displayArray, setDisplayArray] = useState([]);
    const [totalPrice, setTotalPrice] = useState(0);
    const [totalPriceWithoutDisc, setTotalPriceWithoutDisc] = useState(0)
    const handleClick = (item) => {
        if(item.itemQuantity > 0){
        setDisplayArray(prevArray => {
            const itemIndex = prevArray.findIndex(el => el._id === item._id);
            
            if (itemIndex > -1) {
                const updatedArray = prevArray.map((el, index) => {
                    if (index === itemIndex) {
                        const updatedItem = { ...el, userQuantity: el.userQuantity + 1 };
                        return updatedItem;
                    }
                    return el;
                });
                return updatedArray;
            } else {
                const newItem = { ...item, userQuantity: 1 };
                return [...prevArray, newItem];
            }
        });
    }};

    const calculateTotalPrice = (array) => {
        return array.reduce((total, item) => total + (item.saleprice * item.userQuantity), 0);
    };

    // Whenever displayArray changes, recalculate the totalPrice
    useEffect(() => {
        setTotalPrice(calculateTotalPrice(displayArray));
        setTotalPriceWithoutDisc(calculateTotalPrice(displayArray))
    }, [displayArray]);

    return (
        <DisplayContext.Provider value={{displayArray, handleClick, totalPrice, setDisplayArray, setTotalPrice, totalPriceWithoutDisc}}>
            {children}
        </DisplayContext.Provider>
    );
};

export { DisplayContext, DisplayProvider };
