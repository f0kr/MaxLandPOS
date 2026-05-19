import styles from '../../styles/controller.module.css';
import toast from 'react-hot-toast';
import { useState, useContext, useRef, useEffect } from 'react';
import { DisplayContext } from '../../utility/DisplayContext';
import { ClickedItemContext } from '../../utility/ClickedItemContext';
import { useCategories } from '../../utility/useCategoriesHook';
import { UpdateContext } from '../../utility/UpdateContext';
import originalLogo from '../../assets/original.svg';
import { DollarContext } from '../../utility/DollarContext';

export default function Controller() {
  const { isUpdating } = useContext(UpdateContext);
  const { preferedPrice, dollarPrice } = useContext(DollarContext);
  const [state, setState] = useState('');
  const [input, setInput] = useState('');
  const { totalPrice, setTotalPrice, displayArray, setDisplayArray, totalPriceWithoutDisc } = useContext(DisplayContext);
  const { clickedItem, isListening } = useContext(ClickedItemContext);
  const receiptRef = useRef();
  const divRef = useRef();
  const categories = useCategories();
  const [customerName, setCustomerName] = useState('');
  const storedInvoiceNo = localStorage.getItem("invoiceNumber") ? localStorage.getItem("invoiceNumber") : 1;
  const [invoiceNo, setInvoiceNo] = useState(parseFloat(storedInvoiceNo));
  
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (isListening) {
        const key = e.key;
        if (!isNaN(key)) {
          handleNumberClick(key);
        } else if (key === 'Delete') {
          handleClick('delete');
        } else if (key === 'Enter') {
          handleClick('pay');
        } else if (key === '.') {
          handleNumberClick('.');
        } else if (key === 'Backspace') {
          handleNumberDelete();
        }
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [input, clickedItem, displayArray, isListening]);

  // Update item quantities using IPC (SQLite)
  const updateQuantities = async (array) => {
    try {
      await window.database.updateQuantities(array);
    } catch (err) {
      console.error(`Error updating quantities: ${err.message}`);
    }
  };

  // Update category sales using IPC (SQLite)
  const updatedQuantitySold = async (displayArray, categories) => {
    try {
      const categoryData = categories.map((category) => {
        const itemsInCategory = displayArray.filter(item => item.category === category.name);
        const totalQuantitySold = itemsInCategory.reduce((acc, item) => acc + item.userQuantity, 0);
        return { _id: category._id, soldQuantity: totalQuantitySold };
      }).filter(cat => cat.soldQuantity > 0);
      
      if (categoryData.length > 0) {
        await window.database.updateCategorySales(categoryData);
      }
    } catch (err) {
      console.error(`Error updating quantitySold: ${err.message}`);
    }
  };

  const handleGettingName = () => {
    if (divRef.current) divRef.current.style.display = 'flex';
  };

  const handleClose = () => {
    if (divRef.current) divRef.current.style.display = 'none';
  };

  const handlePrint = async () => {
    if (displayArray && customerName) {
      const printContent = receiptRef.current.innerHTML;
      const originalContent = document.body.innerHTML;
      document.body.innerHTML = printContent;
      window.print();
      document.body.innerHTML = originalContent;

      await updatedQuantitySold(displayArray, categories);
      await updateQuantities(displayArray);
      const newInvoiceNo = parseFloat(invoiceNo + 1);
      setInvoiceNo(newInvoiceNo);
      localStorage.setItem("invoiceNumber", newInvoiceNo);
      setDisplayArray([]);
      window.location.reload();
    } else {
      toast.error("ادخل اسم الزبون قبل الطباعة");
    }
  };

  const handleClick = (statevalue) => {
    setState(statevalue);
    switch (statevalue) {
      case 'disc':
        if (input && !isNaN(parseFloat(input)) && preferedPrice === 'IQD') {
          const discountAmount = parseFloat(input);
          setTotalPrice((prevPrice) => Math.max(0, prevPrice - discountAmount));
          setInput('');
        } else if (input && !isNaN(parseFloat(input)) && preferedPrice === 'USD'){
          const discountAmount = parseFloat(input) * (dollarPrice / 100);
          setTotalPrice((prevPrice) => Math.max(0, prevPrice - discountAmount));
          setInput('');
        }
        break;
      case 'delete':
        if (displayArray && clickedItem) {
          setDisplayArray((prevArray) =>
            prevArray
              .map((item) => {
                if (item._id === clickedItem._id) {
                  const updatedQuantity = item.userQuantity - 1;
                  return updatedQuantity > 0 ? { ...item, userQuantity: updatedQuantity } : null;
                }
                return item;
              })
              .filter((item) => item !== null)
          );
        }
        break;
      case 'pay':
        if (displayArray.length > 0) {
          handleGettingName();
        } else {
          toast.error('لا توجد منتجات في السلة');
        }
        break;
      default:
        break;
    }
  };

  const handleNumberClick = (number) => {
    setInput((prev) => prev + number);
  };

  const handleNumberDelete = () => {
    setInput((prev) => prev.slice(0, -1));
  };

  return (
    <div className={styles.controller}>
      <div className={styles.pay} onClick={() => handleClick('pay')}>دفع</div>
      <div className={styles.total}>
        <div className={styles.input}>{input && parseFloat(input).toLocaleString()}</div>
        <div className={styles.totalprice}>
          {preferedPrice === 'IQD'
            ? parseFloat(totalPrice).toLocaleString() + ' IQD'
            : parseFloat((totalPrice * 100 / dollarPrice)).toLocaleString() + ' USD'}
        </div>
      </div>
      <div ref={receiptRef} className={styles.receiptContainer}>
        <div className={styles.receipt}>
          <div className={styles.logoContainer}>
            <img src={originalLogo} alt="Logo" />
          </div>
          <div className={styles.date}>
            <b>Date: {new Date().toLocaleDateString()}</b>
          </div>
          <div className={styles.customerName}>
            <b>Customer: {customerName}</b>
          </div>
          <div className={styles.invoiceNo}>Invoice No: {invoiceNo}</div>
          <table className={styles.itemsTable}>
            <thead>
              <tr>
                <th>Item</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total</th>
              </tr>
            </thead>
            <tbody>
              {displayArray.map((item) => (
                <tr key={item._id}>
                  <td>{item.name}</td>
                  <td>{item.userQuantity}</td>
                  <td>{item.saleprice.toLocaleString()} IQD</td>
                  <td>{(item.userQuantity * item.saleprice).toLocaleString()} IQD</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className={styles.totalAmount}>
            <b>Total: {totalPriceWithoutDisc.toLocaleString()} IQD <br /></b>
            <b>Total After Disc: {totalPrice.toLocaleString()} IQD</b>
          </div>
          <div className={styles.footer}>
            <div className={styles.footerRow}>
              <div>الديوانية قرب سوق التجار</div>
              <div>:العنوان</div>
            </div>
            <div className={styles.footerRow}>
              <div>07810900023<br />07744442597</div>
              <div>:رقم الهاتف</div>
            </div>
            <div className={styles.footerRow}>
              <div>riadh.200008@gmail.com</div>
              <div>:البريد</div>
            </div>
          </div>
        </div>
      </div>
      <div onClick={() => handleNumberClick('1')}>1</div>
      <div onClick={() => handleNumberClick('2')}>2</div>
      <div onClick={() => handleNumberClick('3')}>3</div>
      <div onClick={() => handleNumberClick('4')}>4</div>
      <div onClick={() => handleNumberClick('5')}>5</div>
      <div onClick={() => handleNumberClick('6')}>6</div>
      <div onClick={() => handleNumberClick('7')}>7</div>
      <div onClick={() => handleNumberClick('8')}>8</div>
      <div onClick={() => handleNumberClick('9')}>9</div>
      <div onClick={() => handleNumberClick('.')}>.</div>
      <div onClick={() => handleClick('disc')}><b>خصم</b></div>
      <div onClick={() => handleNumberClick('0')}>0</div>
      <div onClick={() => handleClick('delete')} className={styles.delete}>حذف</div>
      <div
        ref={divRef}
        className={styles.customerInfo}
        style={{
          display: 'none',
          position: 'absolute',
          top: '50%',
          left: '50%',
          transform: 'translate(-50%, -50%)',
          background: '#fff',
          boxShadow: '0 2px 10px rgba(0, 0, 0, 0.1)',
          zIndex: 1000,
        }}
      >
        <input
          type="text"
          placeholder="اسم المستخدم"
          value={customerName}
          onChange={(e) => setCustomerName(e.target.value)}
          style={{
            width: 'fit-content',
            fontSize: '20px',
            border: 'none',
            marginBottom: '10px',
            textAlign: 'center',
          }}
        />
        <button
          className={styles.saveInfo}
          onClick={handlePrint}
          style={{
            border: 'none',
            cursor: 'pointer',
            color: '#000',
            padding: '8px 16px',
            borderRadius: '4px',
            fontWeight: 'bold',
            marginLeft: '10px',
            fontSize: '16px',
          }}
        >
          طباعة
        </button>
        <button
          className={styles.saveInfo}
          onClick={handleClose}
          style={{
            border: 'none',
            cursor: 'pointer',
            color: '#000',
            padding: '8px 16px',
            borderRadius: '4px',
            fontWeight: 'bold',
            marginLeft: '10px',
            fontSize: '16px',
          }}
        >
          اغلاق
        </button>
      </div>
    </div>
  );
}
