import { createContext, useContext, useState } from "react";
import toast from 'react-hot-toast';
import { useProducts } from "./useProducts";
import { UpdateContext } from "./UpdateContext";
import itemLogo from '../assets/item.svg';

const ItemsContext = createContext();

const ItemsProvider = ({ children }) => {
  const { isUpdating } = useContext(UpdateContext);
  const products = useProducts();
  const nameCheck = products.map(product => product.name);
  const [isLoading, setIsLoading] = useState(false);
  const [item, setItem] = useState({
    name: '',
    cost: '',
    saleprice: '',
    itemQuantity: '',
    image: itemLogo,
    description: '',
    category: '',
  });

  const handleChange = (field, value) => {
    setItem(prevItem => ({ ...prevItem, [field]: value }));
  };

  const validateItem = () => {
    const cost = parseFloat(item.cost);
    const saleprice = parseFloat(item.saleprice);

    if (isNaN(cost) || isNaN(saleprice)) {
      toast.error('Cost and sale price must be valid numbers.');
      return false;
    }

    if (saleprice <= cost) {
      toast.error('سعر البيع يجب أن يكون أعلى من التكلفة');
      return false;
    }

    if (!item.name || !item.saleprice || !item.cost || !item.itemQuantity || !item.image || !item.category) {
      toast.error('رجاء املأ كل الحقول المطلوبة');
      return false;
    }

    if (nameCheck.includes(item.name)) {
      toast.error('اسم المنتج موجود مسبقًا, رجاء جرب اسمًا آخر');
      return false;
    }

    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isLoading) {
      setIsLoading(false);
      return;
    }

    if (!validateItem()) {
      setIsLoading(false);
      return;
    }

    setIsLoading(true);

    try {
      // Call IPC to create the item locally
      const newId = await window.database.createItem(item);
      toast.success('تمت إضافة المنتج بنجاح');
    } catch (error) {
      console.error(error);
      toast.error('مشكلة في إضافة المنتج, رجاء جرب من جديد');
    } finally {
      setIsLoading(false);
      isUpdating(true);
    }
  };

  const handleSelect = (e) => {
    setItem(prevItem => ({ ...prevItem, category: e.target.value }));
  };

  return (
    <ItemsContext.Provider value={{ item, handleChange, handleSubmit, handleSelect, isLoading }}>
      {children}
    </ItemsContext.Provider>
  );
};

export { ItemsContext, ItemsProvider };
