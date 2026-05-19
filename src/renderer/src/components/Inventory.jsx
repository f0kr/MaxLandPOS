import { useState, useContext } from 'react';
import styles from '../styles/inventory.module.css';
import ProductEdit from './subcomponents/ProductEdit';
import { SearchContext } from '../utility/SearchContext';
import { UpdateContext } from '../utility/UpdateContext';
import toast, { Toaster } from 'react-hot-toast';

export default function Inventory() {
  const { isUpdating } = useContext(UpdateContext);
  const { results: products, refreshProducts } = useContext(SearchContext);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editIsLoading, setEditIsLoading] = useState(false);
  const totalSale = products.reduce((acc, product) => acc + parseFloat(product.saleprice), 0);
  const totalCost = products.reduce((acc, product) => acc + parseFloat(product.cost), 0);

  const handleDelete = async (productId) => {
    try {
      const changes = await window.database.deleteItem(productId);
      if (changes === 0) {
        toast.error('فشل حذف المنتج');
      } else {
        toast.success('تمت حذف المنتج بنجاح');
        isUpdating(true);
        refreshProducts && refreshProducts();
      }
    } catch (error) {
      console.error('Error deleting the product:', error);
    }
  };

  const handleEditSave = async (updatedProduct) => {
    setEditIsLoading(true);
    try {
      const changes = await window.database.updateItem(updatedProduct);
      if (!changes) {
        toast.error('فشل حفظ المنتج');
      } else {
        toast.success('تم حفظ المنتج بنجاح');
        setEditingProduct(null);
        isUpdating(true);
        refreshProducts && refreshProducts();
      }
    } catch (error) {
      console.error('Error saving the product:', error);
      toast.error('فشل تعديل المنتج, حاول مجددًا');
    } finally {
      setEditIsLoading(false);
    }
  };

  const handleEditClick = (product) => {
    setEditingProduct(product);
  };

  const handleEditClose = () => {
    setEditingProduct(null);
  };

  return (
    <div className={styles.inventory}>
      <div className={styles.info}>
        <h4>{products.length} <b>:عدد المنتجات</b></h4>
        <h4>{totalSale.toLocaleString()} IQD <b>:مبلغ المبيعات الكلي</b></h4>
        <h4>{(totalSale - totalCost).toLocaleString()} IQD <b>:صافي الربح</b></h4>
      </div>

      {editingProduct ? (
        <ProductEdit
          product={editingProduct}
          onClose={handleEditClose}
          onSave={handleEditSave}
          isLoading={editIsLoading}
        />
      ) : (
        <table className={styles.table}>
          <thead>
            <tr>
              <th>اسم المنتج</th>
              <th>التكلفة</th>
              <th>تكلفة البيع</th>
              <th>الصنف</th>
              <th>الكمية</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            {products.map((product) => (
              <tr key={product._id}>
                <td>{product.name}</td>
                <td>{parseFloat(product.cost).toLocaleString()}</td>
                <td>{parseFloat(product.saleprice).toLocaleString()}</td>
                <td>{product.category}</td>
                <td>{product.itemQuantity > 0 ? product.itemQuantity : "نفذ من المخزن"}</td>
                <td>
                  <button onClick={() => handleEditClick(product)}>تعديل</button>
                  <button onClick={() => handleDelete(product._id)}>حذف</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
      <Toaster />
    </div>
  );
}
