import styles from '../../styles/productEdit.module.css';
import { useState } from 'react';
import { useCategories } from '../../utility/useCategoriesHook';
import toast from 'react-hot-toast';
export default function ProductEdit({ product, onClose, onSave, isLoading }) {

    const [formData, setFormData] = useState({
        _id: product._id,
        name: product.name,
        cost: product.cost,
        saleprice: product.saleprice,
        category: product.category,
        itemQuantity: product.itemQuantity,
        description: product.description,
        image: product.image
    });

    const categories = useCategories();

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
    };

    const handleCategoryChange = (e) => {
        const selectedCategory = e.target.value;
        setFormData({
            ...formData,
            category: selectedCategory,
        });
    };

    const handleImageChange = (e) => {
        const file = e.target.files[0];
    
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                const base64String = reader.result;
                setFormData({
                    ...formData,
                    image: base64String,
                });
            };
            reader.readAsDataURL(file); // This will convert the file to a Base64 string
        } else {
            // If no file is selected (input is cleared), keep the existing image string (URL/path)
            setFormData({
                ...formData,
                image: formData.image,
            });
        }
    };
    

    const handleSubmit = (e) => {
        e.preventDefault();

        const { name, cost, saleprice, category, itemQuantity, image } = formData;
        if (!name || !cost || !saleprice || !category || !itemQuantity || !image) {
            toast.error("رجاء املأ كل الحقول المطلوبة");
            return;
        }

        if (parseFloat(saleprice) < parseFloat(cost)) {
            toast.error("سعر البيع يجب أن يكون أعلى من التكلفة");
            return;
        }

        onSave(formData);
    };

    return (
        <div className={styles.productEdit}>
            <h3>تعديل المنتج</h3>
            <form onSubmit={handleSubmit}>
                <div className={styles.formGroup}>
                    <label htmlFor="name">اسم المنتج</label>
                    <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        maxLength='10'
                    />
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="cost">التكلفة</label>
                    <input
                        type="number"
                        id="cost"
                        name="cost"
                        value={formData.cost}
                        onChange={handleInputChange}
                        min="1"
                    />
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="saleprice">سعر البيع</label>
                    <input
                        type="number"
                        id="saleprice"
                        name="saleprice"
                        value={formData.saleprice}
                        onChange={handleInputChange}
                        min="1"
                    />
                </div>
                
                <div className={styles.formGroup}>
                    
                    <textarea
                        name="description"
                        placeholder='الوصف'
                        value={formData.description}
                        onChange={handleInputChange}
                    />
                </div>

                <div className={styles.formGroup}>
                    <label htmlFor="category">الصنف</label>

                   
                    <select
                        id="category"
                        name="category"
                        value={formData.category}
                        onChange={handleCategoryChange}
                    >
                        <option value="">اختر صنفًا</option>
                        {categories && categories.map((category) => (
                            <option key={category._id} value={category.name}>{category.name}</option>
                        ))}
                    </select>
                    
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="itemQuantity">الكمية</label>
                    <input
                        type="number"
                        id="itemQuantity"
                        name="itemQuantity"
                        value={formData.itemQuantity}
                        onChange={handleInputChange}
                        min="0"
                    />
                </div>
                <div className={styles.formGroup}>
                    <label htmlFor="image">صورة المنتج</label>
                    <input
                        type="file"
                        accept="image/*"
                        id="image"
                        name="image"
                        onChange={handleImageChange}
                    />
                </div>
                <div className={styles.buttons}>
                    <button
                   type="submit"
                   disabled={isLoading}
                   style={{ cursor: isLoading ? 'not-allowed' : 'pointer',
                   backgroundColor: isLoading ? 'white' : '#28a745',
                   color: isLoading? '#343a40' : 'white'  
                }}
                 >
                   {isLoading ? 'جارٍ الحفظ...' : 'حفظ'}
                </button>
                    <button type="button" onClick={onClose}>اغلاق</button>
                </div>
            </form>
        </div>
    );
}
