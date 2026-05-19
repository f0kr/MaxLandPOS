import { useState, useEffect, useRef, useContext } from 'react';
import { SearchContext } from '../utility/SearchContext';
import {DollarContext} from '../utility/DollarContext.jsx'
import styles from '../styles/header.module.css';
import logo from '../assets/logo.svg'
import { ClickedItemContext } from '../utility/ClickedItemContext.jsx';

export default function Header({ onShowCreateProduct, onShowCreateCategory, onShowHomePage, onShowInventory, onShowDashBoard }) {
    const [showOptions, setShowOptions] = useState(false);
    const menuRef = useRef(null);
    const {handleInputChange} = useContext(SearchContext)
    const {handleSettingListen} = useContext(ClickedItemContext)
    const {handleSettingDollarPrice, preferedPrice, handleSettingPreferedPrice} = useContext(DollarContext)
    const [display, setDisplay] = useState('none')
    const [userDollarPrice, setUserDollarPrice] = useState(null)
    useEffect(()=>{
        if (display === 'none'){
            handleSettingListen(false)
        }else{
            handleSettingListen(true)
        }
    },[display])
    const logoSize = {
        width: '100px',
        height: '70px',
        maxWidth: '100%',
        maxHeight: '100%',
    }
    // Toggle the options menu
    const handleClick = (e) => {
        e.stopPropagation();
        setShowOptions(!showOptions);
    };

    // Handle clicks outside the menu
    const handleOutsideClick = (e) => {
        if (menuRef.current && !menuRef.current.contains(e.target)) {
            setShowOptions(false);
        }
    };

    // Set up and clean up the event listener for clicks outside the menu
    useEffect(() => {
        document.addEventListener('mousedown', handleOutsideClick);
        return () => document.removeEventListener('mousedown', handleOutsideClick);
    }, []);

    return (
        <div className={styles.header}>
            <img src={logo} alt="Logo" style={logoSize} onClick={onShowHomePage} />
            <input type="text" className={styles.searchInput} placeholder='...بحث' onChange={handleInputChange} />
            <div className={styles.dashBoard} onClick={onShowDashBoard}><b>إحصائيات</b></div>
            <div className={styles.inventory} onClick={onShowInventory}><b>المخزن</b></div>
            <button className={styles.priceButton} onClick={handleSettingPreferedPrice}>{preferedPrice === 'IQD'? 'IQD': 'USD' }</button>
            <div
                className={styles.hum}
                tabIndex={0}
                onClick={handleClick}
            >
                <div></div>
                <div></div>
                <div></div>
            </div>
            
            {showOptions && (
                <div ref={menuRef} className={styles.options}>
                    <div className={styles.option} onClick={onShowCreateProduct}>أضف منتجًا</div>
                    <div className={styles.option} onClick={onShowCreateCategory}>أضف صنفًا</div>
                    <div className={styles.option} onClick={()=> {setDisplay('flex')}}>سعر الدولار</div>
                    <div className={styles.option} onClick={onShowHomePage}>الصفحة الرئيسية</div>
                </div>
            )}
            <div className={styles.dollarPrice} style={{display: display}}>
                <h1>حدد سعر الدولار لليوم</h1>
                <input type="number" onChange={(e)=> setUserDollarPrice(parseFloat(e.target.value))} />
                <button onClick={()=> {handleSettingDollarPrice(userDollarPrice); userDollarPrice? setDisplay('none'): setDisplay('flex')}}>حفظ</button>
                <button onClick={()=> {setDisplay('none')}}>اغلاق</button>
            </div>
           
        </div>
    );
}
