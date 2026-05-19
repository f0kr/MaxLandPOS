import { useState, useEffect, useContext } from 'react';
import { UpdateContext } from './UpdateContext';

export function useCategories() {
  const [data, setData] = useState([]);
  const { isUpdating } = useContext(UpdateContext);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        // Call IPC to get categories from SQLite
        const dataFromDB = await window.database.getCategories();
        setData(dataFromDB);
      } catch (error) {
        console.error("Error fetching categories:", error);
      }
    };
    
    fetchData();
  }, [isUpdating]);
     
  return data;
}
