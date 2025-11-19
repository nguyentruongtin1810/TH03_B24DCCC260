// src/pages/EditProductPage.tsx
import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import ProductForm from '../components/forms/ProductForm';
import { ProductFormValues } from '../types/product';
import { useProducts } from '../context/ProductContext';
import styles from './HomePage.module.css';

const EditProductPage: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { state, dispatch } = useProducts();

    const productId = Number(id);
    const productToEdit = state.products.find(p => p.id === productId);

    const handleUpdate = (data: ProductFormValues) => {
        dispatch({ type: 'UPDATE_PRODUCT', payload: { id: productId, data } });
        alert('Cập nhật sản phẩm thành công!');
        navigate('/');
    };

    if (!productToEdit) {
        return (
            <div className="text-center mt-8 text-2xl font-bold">
                Không tìm thấy sản phẩm để chỉnh sửa.
            </div>
        );
    }

    return (
        <div className={styles.pageContainer}>
            <h1 className="text-2xl font-bold text-center mb-4">✏️ Chỉnh Sửa Sản Phẩm: {productToEdit.ten}</h1>
            <ProductForm
                initialData={productToEdit}
                onSubmit={handleUpdate}
                submitButtonText="Cập Nhật Sản Phẩm"
            />
        </div>
    );
};
export default EditProductPage;