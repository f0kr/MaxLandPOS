import { useState, useEffect, useContext } from 'react';
import { UpdateContext } from './UpdateContext';

export function useProducts() {
  const { updating, isUpdating } = useContext(UpdateContext);
  const [products, setProducts] = useState([]);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Call IPC to get items from SQLite
        const dataFromDB = await window.database.getItems();
        setProducts(dataFromDB);
        isUpdating(false);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    fetchData();
  }, [updating, isUpdating]);
  
  return products;
}
