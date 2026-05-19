import styles from '../../styles/items.module.css';
import { useState, useContext } from 'react';
import { DisplayContext } from '../../utility/DisplayContext';
import { SortContext } from '../../utility/SortContext';
import { SearchContext } from '../../utility/SearchContext';
import { DollarContext } from '../../utility/DollarContext';

export default function Items() {
    const { handleClick } = useContext(DisplayContext);
    const {preferedPrice, dollarPrice} = useContext(DollarContext)
    const [tooltip, setTooltip] = useState({ visible: false, message: '', x: 0, y: 0 });
    const {selectedCategory} = useContext(SortContext);
    const {results} = useContext(SearchContext)
    const imageStyle = {
        width: '80px',
        height: '90px',
        maxWidth: '100%',
        maxHeight: '100%',
    };

    const handleMouseOver = (e, item) => {
        if (item.itemQuantity <= 0) {
            setTooltip({
                visible: true,
                message: 'This item is out of stock',
                x: e.clientX,
                y: e.clientY,
            });
        }
    };

    const handleMouseMove = (e) => {
        if (tooltip.visible) {
            setTooltip((prev) => ({
                ...prev,
                x: e.clientX,
                y: e.clientY,
            }));
        }
    };

    const handleMouseOut = () => {
        setTooltip({ visible: false, message: '', x: 0, y: 0 });
    };


    const filteredData = results
    ? selectedCategory 
        ? results.filter(item => item.category === selectedCategory) 
        : results
    : [];
    
    return (
        <div className={styles.itemsContainer} >
            {filteredData && filteredData.map((item) => (
                <div
                    key={item._id}
                    className={styles.item}
                    onClick={() => item.itemQuantity > 0 && handleClick(item)}
                    onMouseOver={(e) => handleMouseOver(e, item)}
                    onMouseMove={handleMouseMove}
                    onMouseOut={handleMouseOut}
                    style={{
                        backgroundColor: item.itemQuantity <= 0 ? 'gray' : 'rgb(255, 207, 207)',
                        cursor: item.itemQuantity <= 0 ? 'not-allowed' : 'pointer',
                    }}
                >
                    <img 
                        src={item.image} 
                        alt={item.name}
                        style={imageStyle}

                    />

                    {item.name}
                    <div>{ preferedPrice === 'IQD'? 
                    parseFloat(item.saleprice).toLocaleString() + ' ' + 'IQD': parseFloat((item.saleprice * 100) / dollarPrice).toLocaleString() + ' ' + 'USD' } </div>
                    <div style={{fontSize: '0.8rem'}}>{preferedPrice === 'IQD'? parseFloat(item.cost).toLocaleString() + ' ' + 'IQD': parseFloat((item.cost * 100)/ dollarPrice ).toLocaleString() + ' ' + 'USD' } </div>
                    
                </div>
            ))}

            {tooltip.visible && (
                <div
                    className={styles.tooltip}
                    style={{
                        top: tooltip.y + 10,
                        left: tooltip.x + 10,
                        position: 'fixed',
                        backgroundColor: '#333',
                        color: '#fff',
                        padding: '5px 10px',
                        borderRadius: '5px',
                        zIndex: 1000,
                    }}
                >
                    {tooltip.message}
                </div>
            )}
        </div>
    );
}
