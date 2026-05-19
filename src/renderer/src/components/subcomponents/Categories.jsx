import styles from '../../styles/categories.module.css'
import { useContext } from 'react';
import { SortContext } from '../../utility/SortContext';
import { useCategories } from '../../utility/useCategoriesHook';
export default function Categories(){
   const data = useCategories()
   const {onCategorySelect} = useContext(SortContext)

    const imageStyle = {
        width: '50px',
        height: '50px',
        maxWidth: '100%',
        maxHeight: '100%',
      };
    return(
        <div className={styles.categoriesContainer}>
            <div className={styles.category}
            onClick={()=> onCategorySelect(null)}
            > <b>كل المنتجات</b></div>
            {data && data.map((category) => (
                <div 
                key={category._id}
                className={styles.category}
                onClick={() => onCategorySelect(category.name)}
                >
                 {category.name}
                 <img 
                     src={category.image} 
                     alt={category.name}
                     style={imageStyle}
/>
                </div>
            ))}
        </div>
    )
}