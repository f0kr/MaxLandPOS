import { createContext, useState, useContext } from "react";
import { UpdateContext } from "./UpdateContext";
import { useCategories } from "./useCategoriesHook";
import categoryLogo from "../assets/category.svg";
import toast from "react-hot-toast";
import "react-toastify/dist/ReactToastify.css";

const CategoryContext = createContext();

const CategoryProvider = ({ children }) => {
  const { isUpdating } = useContext(UpdateContext);
  const categories = useCategories();
  const nameCheck = categories.map((category) => category.name);
  const [isLoading, setIsLoading] = useState(false);
  const [category, setCategory] = useState({
    name: "",
    image: categoryLogo,
    quantitySold: 0,
  });
  
  const handleChange = (field, value) => {
    setCategory((prevCategory) => ({ ...prevCategory, [field]: value }));
  };
  
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (category.name && !nameCheck.includes(category.name)) {
      setIsLoading(true);
      try {
        // Call IPC to create a new category locally
        const newId = await window.database.createCategory(category);
        toast.success("تمت إضافة الصنف بنجاح");
      } catch (error) {
        console.error(error);
        toast.error("حدث خطأ, رجاء اعد المحاولة");
      } finally {
        isUpdating(true);
        setIsLoading(false);
      }
    } else if (nameCheck.includes(category.name)) {
      setIsLoading(false);
      toast.error("الصنف موجود مسبقًا");
    } else {
      setIsLoading(false);
      toast.error("رجاء ادخل اسمًا");
    }
  };
  
  return (
    <CategoryContext.Provider value={{ category, handleChange, handleSubmit, isLoading }}>
      {children}
    </CategoryContext.Provider>
  );
};

export { CategoryContext, CategoryProvider };
