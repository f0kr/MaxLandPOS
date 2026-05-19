import { useContext } from 'react';
import styles from '../styles/createProduct.module.css';
import { ItemsContext } from '../utility/ItemsContext';
import { useCategories } from '../utility/useCategoriesHook';
import toast from 'react-hot-toast';

export default function CreateProduct() {
  const { item, handleChange, handleSubmit, handleSelect, isLoading } = useContext(ItemsContext);
  const categories = useCategories();

  // File input handler for product images with fallback to default image if no file is chosen
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        handleChange('image', reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      // If no file is selected, leave the default image intact (which was set on initialization)
    }
  };

  return (
    <div className={styles.createProduct}>
      <div className={styles.header}>
        <div>
          <b>منتج جديد</b>
        </div>
      </div>

      <form onSubmit={handleSubmit} className={styles.form}>
        <label>
          اسم المنتج
          <input
            type="text"
            maxLength="12"
            value={item.name}
            onChange={(e) => handleChange('name', e.target.value)}
          />
        </label>

        <label>
          التكلفة
          <input
            type="number"
            min="1"
            value={item.cost}
            onChange={(e) => handleChange('cost', e.target.value)}
          />
        </label>

        <label>
          سعر البيع
          <input
            type="number"
            min="1"
            value={item.saleprice}
            onChange={(e) => handleChange('saleprice', e.target.value)}
          />
        </label>

        <label>
          الكمية
          <input
            type="number"
            min="1"
            value={item.itemQuantity}
            onChange={(e) => handleChange('itemQuantity', e.target.value)}
          />
        </label>

        <label className={styles.imageLabel}>
          <input type="file" accept="image/*" onChange={handleFileChange} />
        </label>

        <textarea
          placeholder="وصف المنتج"
          value={item.description}
          onChange={(e) => handleChange('description', e.target.value)}
        />

        <select value={item.category} onChange={handleSelect}>
          <option>أختر صنفًا</option>
          {categories &&
            categories.map((category) => (
              <option key={category._id} value={category.name}>
                {category.name}
              </option>
            ))}
        </select>

        <button
          type="submit"
          className={styles.save}
          disabled={isLoading}
          style={{
            cursor: isLoading ? 'not-allowed' : 'pointer',
            backgroundColor: isLoading ? 'white' : '#28a745',
            color: isLoading ? '#343a40' : 'white',
          }}
        >
          {isLoading ? 'جارٍ الحفظ...' : 'حفظ'}
        </button>
      </form>
    </div>
  );
}
