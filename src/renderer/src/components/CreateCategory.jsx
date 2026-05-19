import styles from '../styles/createCategory.module.css';
import { useContext } from 'react';
import { CategoryContext } from '../utility/CategoryContext';

export default function CreateCategory() {
  const { category, handleChange, handleSubmit, isLoading } = useContext(CategoryContext);

  // When a file is chosen, use its data URL; if none, keep the default image
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        handleChange('image', reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      // If no file is selected, reassign the default (which is already set in state)
      // Optionally, you can also explicitly set it:
      // handleChange('image', category.defaultImage);
    }
  };

  return (
    <div className={styles.createCategory}>
      <div className={styles.header}>
        <div>
          <b>صنف جديد</b>
        </div>
      </div>

      <div className={styles.form}>
        <label>
          اسم الصنف
          <input
            type="text"
            maxLength="12"
            value={category.name}
            onChange={(e) => handleChange('name', e.target.value)}
          />
        </label>

        <label className={styles.imageLabel}>
          <input type="file" accept="image/*" onChange={handleFileChange} />
        </label>

        <button
          type="submit"
          className={styles.save}
          disabled={isLoading}
          onClick={handleSubmit}
          style={{
            cursor: isLoading ? 'not-allowed' : 'pointer',
            backgroundColor: isLoading ? 'white' : '#28a745',
            color: isLoading ? '#343a40' : 'white',
          }}
        >
          {isLoading ? 'جارٍ الحفظ...' : 'حفظ'}
        </button>
      </div>
    </div>
  );
}
